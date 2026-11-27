import { useState, useEffect, useRef } from 'react';
import { Heart, Calendar, MapPin, Users } from 'lucide-react';
import { loadVehicles, getCategories, Vehicle } from '../data/tataVehicles';

interface VehiclesProps {
  setCurrentPage?: (page: string) => void;
  setSelectedVehicleId?: (id: number) => void;
}

// Helper function to format image paths for Vite
// Vite serves static assets from public folder and handles spaces automatically
const encodeImagePath = (path: string): string => {
  if (!path) return '';
  // Encode each path segment, but preserve + character for Vite static assets
  // Vite handles + in folder/file names correctly when not encoded
  return path.split('/').map(segment => {
    // Encode the segment, then decode + back to + (Vite needs + as-is for static assets)
    return encodeURIComponent(segment).replace(/%2B/g, '+');
  }).join('/');
};

// Helper to safely get brand from sessionStorage
const getSavedBrand = (): 'tata' | 'massey' | null => {
  try {
    const saved = sessionStorage.getItem('sahni_selectedBrand');
    if (saved === 'tata' || saved === 'massey') {
      return saved;
    }
  } catch (e) {
    // ignore sessionStorage errors
  }
  return null;
};

// Helper to safely save brand to sessionStorage
const saveBrand = (brand: 'tata' | 'massey' | null) => {
  try {
    if (brand) {
      sessionStorage.setItem('sahni_selectedBrand', brand);
    } else {
      sessionStorage.removeItem('sahni_selectedBrand');
    }
  } catch (e) {
    // ignore storage errors
  }
};

export default function Vehicles({ setCurrentPage, setSelectedVehicleId }: VehiclesProps) {
  // Initialize brand from sessionStorage immediately to prevent blank page
  const [selectedBrand, setSelectedBrand] = useState<'tata' | 'massey' | null>(() => getSavedBrand());
  const [selectedFilter, setSelectedFilter] = useState<'popular' | 'large' | 'small' | 'all'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [imageErrors, setImageErrors] = useState<Set<number>>(new Set());
  const [brandImageErrors, setBrandImageErrors] = useState<{ tata: boolean; massey: boolean }>({ tata: false, massey: false });
  const scrollRevealRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [searchParams, setSearchParams] = useState({
    pickUpDate: '',
    droppingDate: '',
    pickUpLocation: '',
    droppingLocation: '',
  });
  const vehiclesSectionRef = useRef<HTMLDivElement>(null);
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  
  // Load vehicles and categories on mount
  useEffect(() => {
    const loadData = async () => {
      const loadedVehicles = await loadVehicles();
      const loadedCategories = await getCategories();
      setVehicles(loadedVehicles);
      setCategories(loadedCategories);
    };
    loadData();
  }, []);

  // Restore brand selection on mount - this ensures brand is restored when navigating back
  useEffect(() => {
    // Double-check sessionStorage on mount (in case it was updated elsewhere)
    // This ensures brand is restored when navigating back from vehicle detail
    const savedBrand = getSavedBrand();
    if (savedBrand && savedBrand !== selectedBrand) {
      setSelectedBrand(savedBrand);
    }
  }, []); // Only run on mount

  const toggleFavorite = (vehicleId: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(vehicleId)) {
        newFavorites.delete(vehicleId);
      } else {
        newFavorites.add(vehicleId);
      }
      return newFavorites;
    });
  };

  // Extract price values for display
  const getPriceDisplay = (priceString?: string) => {
    if (!priceString) return { total: '', monthly: '' };
    const match = priceString.match(/₹([\d.]+)\s*Lakh/);
    if (match) {
      const lakhs = parseFloat(match[1]);
      const total = `₹${(lakhs * 100000).toLocaleString('en-IN')}`;
      const monthly = `₹${Math.round((lakhs * 100000) / 60).toLocaleString('en-IN')}/month`;
      return { total, monthly };
    }
    return { total: priceString, monthly: '' };
  };


  // Filter vehicles based on selected category and filter
  const filteredVehicles = vehicles.filter(vehicle => {
    // Filter by category
    if (selectedCategory !== 'all' && vehicle.category !== selectedCategory) {
      return false;
    }
    // Filter by size/popularity
    if (selectedFilter === 'popular') {
      return vehicle.popular === true;
    }
    if (selectedFilter === 'large') {
      return vehicle.size === 'large';
    }
    if (selectedFilter === 'small') {
      return vehicle.size === 'small';
    }
    // For 'all' or any other filter, show all vehicles
    return true;
  });

  // Set up intersection observer for scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    }, observerOptions);

    scrollRevealRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => {
      scrollRevealRefs.current.forEach((ref) => {
        if (ref) observer.unobserve(ref);
      });
    };
  }, [filteredVehicles.length]); // Re-run when vehicles change

  // Debug: Log to console (remove in production)
  useEffect(() => {
    console.log('Vehicles loaded:', vehicles.length);
    console.log('Filtered vehicles:', filteredVehicles.length);
    console.log('Selected category:', selectedCategory);
    console.log('Selected filter:', selectedFilter);
  }, [vehicles.length, filteredVehicles.length, selectedCategory, selectedFilter]);


  const handleVehicleClick = (vehicleId: number) => {
    // Ensure brand is saved before navigating to detail
    if (selectedBrand) {
      saveBrand(selectedBrand);
    }
    if (setSelectedVehicleId) {
      setSelectedVehicleId(vehicleId);
    }
    if (setCurrentPage) {
      setCurrentPage('vehicle-detail');
    }
  };

  const handleBookingNow = () => {
    // Navigate to contact page or show booking form
    if (setCurrentPage) {
      setCurrentPage('contact');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSeeAllTrucks = () => {
    // Scroll to vehicles section or show all vehicles
    setSelectedFilter('all');
    if (vehiclesSectionRef.current) {
      vehiclesSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSearchTruck = () => {
    // Filter vehicles based on search criteria
    // For now, just scroll to vehicles section
    if (vehiclesSectionRef.current) {
      vehiclesSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    // You can add more complex filtering logic here based on searchParams
  };

  // Handle brand selection
  const handleBrandSelect = (brand: 'tata' | 'massey') => {
    setSelectedBrand(brand);
    saveBrand(brand);
    if (brand === 'massey') {
      // Navigate to Massey Ferguson products page
      if (setCurrentPage) {
        setCurrentPage('massey-products');
      }
    } else {
      // Show Tata vehicles
      if (vehiclesSectionRef.current) {
        vehiclesSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  // Ensure we always have a fallback - if brand is null, show brand selection
  // This prevents blank pages
  if (!selectedBrand) {
    return (
      <div className="bg-white min-h-screen">
        {/* Brand Selection Section */}
        <section className="relative bg-gradient-to-br from-gray-50 to-white py-16 sm:py-20 md:py-24 lg:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 mb-4">
                Select Your <span className="text-red-600">Vehicle Brand</span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto">
                Choose from our authorized vehicle dealerships
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-4xl mx-auto">
              {/* Tata Brand Card */}
              <button
                onClick={() => handleBrandSelect('tata')}
                className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-2 border-gray-200 hover:border-red-600"
              >
                <div className="relative h-64 bg-gradient-to-br from-blue-50 to-white flex items-center justify-center p-8">
                  <div className="text-center">
                    <div className="mb-4">
                      {!brandImageErrors.tata ? (
                        <img
                          src="/images/konda.png"
                          alt="Tata Motors"
                          className="h-32 w-auto mx-auto object-contain"
                          onError={() => {
                            setBrandImageErrors(prev => ({ ...prev, tata: true }));
                          }}
                        />
                      ) : (
                        <div className="text-6xl font-bold text-blue-600">TATA</div>
                      )}
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 group-hover:text-red-600 transition-colors">
                      Tata Motors
                    </h2>
                    <p className="text-gray-600 mt-2">Commercial Vehicles & Trucks</p>
                  </div>
                </div>
                <div className="p-6 bg-gray-50">
                  <div className="flex items-center justify-center text-red-600 font-semibold group-hover:text-red-700">
                    <span>View Vehicles</span>
                    <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </button>

              {/* Massey Ferguson Brand Card */}
              <button
                onClick={() => handleBrandSelect('massey')}
                className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border-2 border-gray-200 hover:border-red-600"
              >
                <div className="relative h-64 bg-gradient-to-br from-red-50 to-white flex items-center justify-center p-8">
                  <div className="text-center">
                    <div className="mb-4">
                      {!brandImageErrors.massey ? (
                        <img
                          src="/images/kishore.png"
                          alt="Massey Ferguson"
                          className="h-32 w-auto mx-auto object-contain"
                          onError={() => {
                            setBrandImageErrors(prev => ({ ...prev, massey: true }));
                          }}
                        />
                      ) : (
                        <div className="text-4xl font-bold text-red-600">MF</div>
                      )}
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 group-hover:text-red-600 transition-colors">
                      Massey Ferguson
                    </h2>
                    <p className="text-gray-600 mt-2">Tractors & Agricultural Equipment</p>
                  </div>
                </div>
                <div className="p-6 bg-gray-50">
                  <div className="flex items-center justify-center text-red-600 font-semibold group-hover:text-red-700">
                    <span>View Products</span>
                    <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Brand Header with Back Button */}
      <section className="bg-gray-900 text-white py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <button
              onClick={() => {
                saveBrand(null);
                setSelectedBrand(null);
              }}
              className="flex items-center text-white hover:text-red-400 transition-colors"
            >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Brand Selection
          </button>
        </div>
      </section>

      {/* Hero Section - Find a Truck */}
      <section className="relative bg-white py-8 sm:py-12 md:py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 items-center">
            {/* Left Side - Content */}
            <div className="py-2 sm:py-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-gray-900 mb-4 sm:mb-5 md:mb-6">
                Find a <span className="text-red-600">Truck</span>
              </h1>
              <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-4 sm:mb-6 md:mb-8 leading-relaxed">
                // Allow us to guide you through the innovative stress free approach in finding your dream truck.
              </p>
              <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 mb-4 sm:mb-6 md:mb-8">
                <button 
                  onClick={handleBookingNow}
                  className="bg-red-600 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-red-700 transition-colors w-full sm:w-auto"
                >
                  Book Now
                </button>
                <button 
                  onClick={handleSeeAllTrucks}
                  className="bg-white text-red-600 px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-bold text-base sm:text-lg border-2 border-red-600 hover:bg-red-50 transition-colors w-full sm:w-auto"
                >
                  See All Trucks
                </button>
              </div>

              {/* Search Form */}
              <div className="bg-gray-50 p-4 sm:p-5 md:p-6 rounded-xl border-2 border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Pick Up Date</label>
                    <div className="flex items-center bg-white border-2 border-gray-300 rounded-lg px-4 py-3">
                      <Calendar size={20} className="text-gray-500 mr-2" />
                      <input 
                        type="date" 
                        className="w-full outline-none text-gray-700" 
                        value={searchParams.pickUpDate}
                        onChange={(e) => setSearchParams({...searchParams, pickUpDate: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Dropping Date</label>
                    <div className="flex items-center bg-white border-2 border-gray-300 rounded-lg px-4 py-3">
                      <Calendar size={20} className="text-gray-500 mr-2" />
                      <input 
                        type="date" 
                        className="w-full outline-none text-gray-700" 
                        value={searchParams.droppingDate}
                        onChange={(e) => setSearchParams({...searchParams, droppingDate: e.target.value})}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Pick Up Location</label>
                    <div className="flex items-center bg-white border-2 border-gray-300 rounded-lg px-4 py-3">
                      <MapPin size={20} className="text-gray-500 mr-2" />
                      <select 
                        className="w-full outline-none text-gray-700 bg-transparent"
                        value={searchParams.pickUpLocation}
                        onChange={(e) => setSearchParams({...searchParams, pickUpLocation: e.target.value})}
                      >
                        <option value="">Select Location</option>
                        <option>Vijayawada</option>
                        <option>Hyderabad</option>
                        <option>Bangalore</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Dropping Location</label>
                    <div className="flex items-center bg-white border-2 border-gray-300 rounded-lg px-4 py-3">
                      <MapPin size={20} className="text-gray-500 mr-2" />
                      <select 
                        className="w-full outline-none text-gray-700 bg-transparent"
                        value={searchParams.droppingLocation}
                        onChange={(e) => setSearchParams({...searchParams, droppingLocation: e.target.value})}
                      >
                        <option value="">Select Location</option>
                        <option>Vijayawada</option>
                        <option>Hyderabad</option>
                        <option>Bangalore</option>
                      </select>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={handleSearchTruck}
                  className="w-full bg-white text-red-600 px-6 py-3 rounded-lg font-bold text-lg border-2 border-red-600 hover:bg-red-50 transition-colors"
                >
                  Search a Truck
                </button>
              </div>
            </div>

            {/* Right Side - Truck Video */}
            <div className="relative p-0 m-0">
              <div className="relative w-full h-full min-h-[500px] overflow-hidden">
                <video
                  src="/videos/videoplayback.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                >
                  Your browser does not support the video tag.
                </video>
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-white/30"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Collection Trucks Section */}
      <section ref={vehiclesSectionRef} className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-4xl font-bold text-gray-900 mb-2">Our collection trucks</h2>
            <p className="text-lg text-gray-600 mb-6">
              // Allow us to guide you through the innovative stress free approach in finding your dream truck.
            </p>

            {/* Category Filter Tabs */}
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-700 mb-3">Filter by Category</h3>
              <div className="flex flex-wrap gap-3 mb-4">
                <button
                  onClick={() => setSelectedCategory('all')}
                  className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                    selectedCategory === 'all'
                      ? 'bg-red-600 text-white shadow-lg scale-105'
                      : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
                  }`}
                >
                  All Vehicles
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-6 py-2 rounded-lg font-semibold transition-all duration-300 ${
                      selectedCategory === cat
                        ? 'bg-red-600 text-white shadow-lg scale-105'
                        : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
                    }`}
                  >
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-3 mb-8">
              <button
                onClick={() => setSelectedFilter('popular')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedFilter === 'popular'
                    ? 'bg-red-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
                }`}
              >
                Popular
              </button>
              <button
                onClick={() => setSelectedFilter('large')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedFilter === 'large'
                    ? 'bg-red-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
                }`}
              >
                Large Truck
              </button>
              <button
                onClick={() => setSelectedFilter('small')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedFilter === 'small'
                    ? 'bg-red-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
                }`}
              >
                Small Truck
              </button>
              <button
                onClick={() => setSelectedFilter('all')}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedFilter === 'all'
                    ? 'bg-red-600 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-700 hover:bg-gray-50 border-2 border-gray-200'
                }`}
              >
                All
              </button>
            </div>
          </div>

          {/* Vehicle Cards Grid */}
          {!vehicles || vehicles.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600 mb-4">Loading vehicles...</p>
              <p className="text-sm text-gray-500 mb-4">Please wait while we load the vehicle data.</p>
            </div>
          ) : filteredVehicles.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600 mb-4">No vehicles found matching your filters.</p>
              <p className="text-sm text-gray-500 mb-4">Total vehicles: {vehicles.length}</p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedFilter('all');
                }}
                className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
              >
                Show All Vehicles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8 items-stretch">
              {filteredVehicles.map((vehicle: Vehicle, index: number) => {
                try {
                  const priceDisplay = getPriceDisplay(vehicle.price);
                  const isFavorite = favorites.has(vehicle.id);
                  const imagePath = vehicle.images && vehicle.images.length > 0 ? vehicle.images[0] : '';
                  const encodedPath = imagePath ? encodeImagePath(imagePath) : '';
                  
                  return (
                    <div
                      key={`vehicle-${vehicle.id}-${index}`}
                      ref={(el) => {
                        if (scrollRevealRefs.current) {
                          scrollRevealRefs.current[index] = el;
                        }
                      }}
                      className="scroll-reveal"
                    >
                      <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 card-hover flex flex-col h-full">
                    {/* Vehicle Image */}
                    <div className="relative h-80 bg-gray-100 overflow-hidden group flex-shrink-0">
                      {encodedPath && !imageErrors.has(vehicle.id) ? (
                        <img
                          key={`img-${vehicle.id}-${imagePath}`}
                          src={encodedPath}
                          alt={vehicle.name}
                          className="w-full h-full object-contain bg-gray-50 group-hover:scale-105 transition-transform duration-500"
                          loading="lazy"
                          onError={() => {
                            // Debug: Log the failed path
                            console.error(`Image failed to load for ${vehicle.name}:`, {
                              originalPath: imagePath,
                              encodedPath: encodedPath,
                              vehicleId: vehicle.id
                            });
                            // Mark this image as failed using React state
                            setImageErrors(prev => new Set(prev).add(vehicle.id));
                          }}
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-500">
                          <div className="text-center text-xs p-2">
                            <div>{encodedPath ? 'Image not found' : 'No Image Available'}</div>
                            {encodedPath && (
                              <div className="text-xs mt-1 text-gray-400">{vehicle.name}</div>
                            )}
                          </div>
                        </div>
                      )}
                      
                      {/* Heart Icon (Favorite) */}
                      <button
                        onClick={(e) => toggleFavorite(vehicle.id, e)}
                        className="absolute top-3 right-3 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all z-10"
                      >
                        <Heart 
                          size={20} 
                          className={isFavorite ? 'text-red-600 fill-red-600' : 'text-gray-600'} 
                        />
                      </button>
                    </div>

                    {/* Vehicle Details */}
                    <div className="p-5 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold text-gray-900 mb-2 min-h-[3.5rem] flex items-center">{vehicle.name}</h3>
                      
                      {/* Price */}
                      {priceDisplay.total && (
                        <div className="mb-3">
                          <div className="text-2xl font-bold text-gray-900">{priceDisplay.total}</div>
                        </div>
                      )}

                      {/* Seating */}
                      {vehicle.specs.seating && (
                        <div className="flex items-center text-gray-600 mb-4">
                          <Users size={18} className="mr-2" />
                          <span className="text-sm">{vehicle.specs.seating} Seater</span>
                        </div>
                      )}

                      {/* Spacer to push button to bottom */}
                      <div className="flex-grow"></div>

                      {/* Booking Button */}
                      <button
                        onClick={() => handleVehicleClick(vehicle.id)}
                        className="w-full bg-red-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-red-700 transition-colors mt-auto"
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>
                  );
                } catch (error) {
                  console.error('Error rendering vehicle:', vehicle?.id, error);
                  return (
                    <div key={vehicle?.id || index} className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 p-4">
                      <p className="text-red-600">Error loading vehicle {vehicle?.id || index}</p>
                    </div>
                  );
                }
              })}
            </div>
          )}

          {/* See All Trucks Button */}
          {filteredVehicles.length > 0 && (
            <div className="text-center">
              <button 
                onClick={handleSeeAllTrucks}
                className="bg-white text-red-600 px-8 py-4 rounded-lg font-bold text-lg border-2 border-red-600 hover:bg-red-50 transition-colors"
              >
                See All Trucks
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

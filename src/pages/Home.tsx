import { useEffect, useRef, useState } from 'react';
import { Building2, Users, Fuel, Package, Car, TrendingUp, Eye, Target, ArrowRight, Play, Droplet, MapPin, Mail, Phone, Calendar, User, MessageSquare } from 'lucide-react';
import { tataVehicles } from '../data/tataVehicles';

interface HomeProps {
  setCurrentPage?: (page: string) => void;
}

// Helper function to encode image paths for Vite
const encodeImagePath = (path: string): string => {
  if (!path) return '';
  // Encode each path segment, but preserve + character for Vite static assets
  // Vite handles + in folder/file names correctly when not encoded
  return path.split('/').map(segment => {
    // Encode the segment, then decode + back to + (Vite needs + as-is for static assets)
    return encodeURIComponent(segment).replace(/%2B/g, '+');
  }).join('/');
};

export default function Home({ setCurrentPage }: HomeProps) {
  const scrollRevealRefs = useRef<(HTMLDivElement | null)[]>([]);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoEnded, setVideoEnded] = useState(false);
  const [currentVanIndex, setCurrentVanIndex] = useState(0);
  
  // Form state for appointment booking
  const [appointmentForm, setAppointmentForm] = useState({
    name: '',
    email: '',
    phone: '',
    requirement: '',
  });

  // Van images - placeholder images that can be replaced later
  const vanImages = [
    'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1920&h=1080&fit=crop',
    'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1920&h=1080&fit=crop',
  ];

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
  }, []);

  // Handle video end - switch to van images
  useEffect(() => {
    const handleVideoEnd = () => {
      setVideoEnded(true);
    };

    const video = videoRef.current;
    if (video) {
      video.addEventListener('ended', handleVideoEnd);
      return () => {
        video.removeEventListener('ended', handleVideoEnd);
      };
    }
  }, []);

  // Auto-rotate van images after video ends
  useEffect(() => {
    if (videoEnded) {
      const interval = setInterval(() => {
        setCurrentVanIndex((prev) => (prev + 1) % vanImages.length);
      }, 4000); // Change image every 4 seconds

      return () => clearInterval(interval);
    }
  }, [videoEnded, vanImages.length]);

  const verticals = [
    {
      id: 'fuel',
      icon: Fuel,
      title: 'Fuel Stations',
      pageId: 'verticals',
    },
    {
      id: 'lubricants',
      icon: Droplet,
      title: 'Lubricants Distribution',
      pageId: 'verticals',
    },
    {
      id: 'aftermarket',
      icon: Package,
      title: 'Auto Components',
      pageId: 'verticals',
    },
    {
      id: 'institutional',
      icon: Building2,
      title: 'Institutional & Government Sales',
      pageId: 'verticals',
    },
    {
      id: 'dealerships',
      icon: Car,
      title: 'Vehicle Dealerships',
      pageId: 'verticals',
    },
  ];

  const handleVerticalClick = (verticalId: string) => {
    if (setCurrentPage) {
      if (verticalId === 'fuel') {
        setCurrentPage('fuel-stations');
      } else if (verticalId === 'lubricants') {
        setCurrentPage('lubricants-companies');
      } else if (verticalId === 'dealerships') {
        setCurrentPage('vehicles');
      } else {
        setCurrentPage('verticals');
        // Scroll to the specific vertical section after a short delay
        setTimeout(() => {
          const element = document.getElementById(verticalId);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      }
    }
  };

  return (
    <div className="bg-white">
      {/* Hero Section - Our Verticals */}
      <section className="relative py-8 sm:py-12 md:py-16 lg:py-20 bg-white min-h-[600px] sm:min-h-[700px] md:min-h-screen flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/aboutus.png"
            alt="About Sahni Group"
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'https://images.unsplash.com/photo-1556761175-b413dfb5e3d7?w=1920&h=1080&fit=crop';
            }}
          />
          <div className="absolute inset-0 bg-white/80"></div>
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          {/* Top Section - Banner and Title */}
          <div className="relative mb-8 sm:mb-12 md:mb-16 text-center">
            {/* Main Heading */}
            <div className="mb-6 sm:mb-8 md:mb-12">
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black uppercase mb-2 sm:mb-3 md:mb-4 tracking-tight px-2">
                OUR VERTICALS
              </h1>
              <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-semibold text-gray-800 uppercase px-2">
                SAHNI GROUP IS INVOLVED IN 5 MAJOR VERTICALS
              </h2>
            </div>
          </div>

          {/* Verticals Display - Professional Buttons */}
          <div className="relative py-4 sm:py-6 md:py-8 lg:py-12 px-2 sm:px-4 md:px-6 lg:px-8">
            <div className="flex flex-col items-center gap-4 sm:gap-6 md:gap-8">
              {/* First Row - 3 Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 md:gap-6 lg:gap-8 xl:gap-12 w-full">
                {verticals.slice(0, 3).map((vertical, index) => {
                  const Icon = vertical.icon;
                  
                  return (
                    <button
                      key={vertical.id}
                      onClick={() => handleVerticalClick(vertical.id)}
                      className="group relative flex items-center justify-center bg-gray-900 hover:bg-black text-white px-4 py-3 sm:px-6 sm:py-4 md:px-8 md:py-5 lg:px-10 lg:py-6 xl:px-12 xl:py-7 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto min-w-max"
                    >
                      <Icon size={20} className="text-white mr-2 sm:mr-3 md:mr-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0" />
                      <span className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold uppercase tracking-wider text-center sm:text-left whitespace-nowrap">
                        {vertical.title}
                      </span>
                      <ArrowRight size={16} className="ml-2 sm:ml-3 md:ml-4 text-white transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                    </button>
                  );
                })}
              </div>
              
              {/* Second Row - 2 Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 md:gap-6 lg:gap-8 xl:gap-12 w-full">
                {verticals.slice(3, 5).map((vertical, index) => {
                  const Icon = vertical.icon;
                  
                  return (
                    <button
                      key={vertical.id}
                      onClick={() => handleVerticalClick(vertical.id)}
                      className="group relative flex items-center justify-center bg-gray-900 hover:bg-black text-white px-4 py-3 sm:px-6 sm:py-4 md:px-8 md:py-5 lg:px-10 lg:py-6 xl:px-12 xl:py-7 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto min-w-max"
                    >
                      <Icon size={20} className="text-white mr-2 sm:mr-3 md:mr-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0" />
                      <span className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold uppercase tracking-wider text-center sm:text-left whitespace-nowrap">
                        {vertical.title}
                      </span>
                      <ArrowRight size={16} className="ml-2 sm:ml-3 md:ml-4 text-white transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Leadership Section */}
          <div className="relative mt-8 sm:mt-12 md:mt-16 pt-8 sm:pt-12 md:pt-16 border-t border-gray-300">
            <div className="text-center mb-6 sm:mb-8 md:mb-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black uppercase mb-2 tracking-tight">LEADERSHIP</h2>
              <div className="w-16 sm:w-20 md:w-24 h-1 bg-red-600 mx-auto"></div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
              {/* Gurjeet Singh Sahni */}
              <div className="bg-gray-900 rounded-lg p-4 sm:p-6 md:p-8 text-white">
                <div className="text-center mb-4 sm:mb-6">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mx-auto mb-3 sm:mb-4 rounded-full overflow-hidden border-4 border-yellow-400 shadow-xl">
                    <img
                      src="/images/gurjeeth.png"
                      alt="Gurjeet Singh Sahni"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 text-center">GURJEET SINGH SAHNI</h3>
                <p className="text-base sm:text-lg md:text-xl mb-3 sm:mb-4 text-center text-gray-300">Current Director</p>
                <div className="space-y-1 sm:space-y-2 text-xs sm:text-sm">
                  <p className="text-gray-300">• Director</p>
                  <p className="text-gray-300">• Executive Member - Andhra Chamber of Commerce</p>
                  <p className="text-gray-300">• General Secretary - NSM Old Students Association</p>
                  <p className="text-gray-300">• Core Committee Member - Society for Vibrant Vijayawada</p>
                  <p className="text-gray-300">• Executive Member - Andhra Motor Merchants Association (AMMA)</p>
                  <p className="text-gray-300">• Past President - BNI Alpha with All time Record of 100 Crore</p>
                </div>
              </div>

              {/* Late Harvinder Singh Sahni */}
              <div className="bg-gray-900 rounded-lg p-4 sm:p-6 md:p-8 text-white">
                <div className="text-center mb-4 sm:mb-6">
                  <div className="relative w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 mx-auto mb-3 sm:mb-4 rounded-full overflow-hidden border-4 border-yellow-400 shadow-xl">
                    <img
                      src="/images/founder.png"
                      alt="Late Harvinder Singh Sahni"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-2 text-center">LATE HARVINDER SINGH SAHNI</h3>
                <p className="text-base sm:text-lg md:text-xl mb-3 sm:mb-4 text-center text-gray-300">Founder (1965)</p>
                <div className="bg-yellow-400 px-4 py-2 sm:px-6 sm:py-3 rounded-lg mb-4 sm:mb-6 text-center">
                  <span className="text-gray-900 font-bold uppercase text-xs sm:text-sm">FOUNDER LATE HARVINDER SINGH SAHNI</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-center mb-3 sm:mb-4">
                  A visionary entrepreneur who established Sahni Group in 1965 with a clear mission: Building Businesses, Creating Employment.
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-center">
                  His legacy of integrity, hard work, and community service continues to inspire our organization today.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="relative w-full bg-gray-900 overflow-hidden">
        <div className="relative w-full">
          <video
            src="/videos/videoplayback1.mp4"
            autoPlay
            loop
            muted
            playsInline
            className="w-full h-auto object-contain"
          >
            Your browser does not support the video tag.
          </video>
          <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-gray-900/20"></div>
        </div>
      </section>

      {/* Our Work Section */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-12 md:mb-16 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black uppercase tracking-tight mb-2 sm:mb-3 md:mb-4">OUR VEHICLES</h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 px-2">
              Explore our complete range of Tata Motors commercial vehicles and automotive solutions
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-3 md:gap-4">
            {tataVehicles
              .filter(vehicle => vehicle.images && vehicle.images.length > 0)
              .slice(0, 10) // Limit to 10 images (2 rows: 5 columns x 2 rows = 10)
              .map((vehicle, index) => {
                // Get the first image (front-facing) from each vehicle
                const firstImage = vehicle.images[0];
                const encodedImagePath = encodeImagePath(firstImage);
                return (
              <div
                key={vehicle.id}
                ref={(el) => (scrollRevealRefs.current[8 + index] = el)}
                className="scroll-reveal"
                onClick={() => {
                  if (setCurrentPage) {
                    setCurrentPage('vehicles');
                    // Scroll to vehicles section after navigation
                    setTimeout(() => {
                      const vehiclesSection = document.getElementById('vehicles-section');
                      if (vehiclesSection) {
                        vehiclesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }
                    }, 100);
                  }
                }}
              >
                <div className="relative h-40 sm:h-48 md:h-56 lg:h-64 overflow-hidden rounded-lg card-hover cursor-pointer group">
                  <img
                    src={encodedImagePath}
                    alt={vehicle.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://via.placeholder.com/400x300/DC2626/FFFFFF?text=' + encodeURIComponent(vehicle.name);
                    }}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white text-xs sm:text-sm font-semibold text-center">{vehicle.name}</p>
                  </div>
                </div>
              </div>
            );
            })}
          </div>
        </div>
      </section>

      {/* Our Next Project Section - TAFE & Massey Ferguson */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6 sm:mb-8 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-black uppercase tracking-tight mb-2 sm:mb-3 md:mb-4">
              OUR NEW PROJECT
            </h2>
            <div className="w-16 sm:w-20 md:w-24 h-1 bg-red-600 mx-auto"></div>
          </div>

          <div className="bg-white rounded-xl sm:rounded-2xl shadow-2xl overflow-hidden border-2 border-gray-200">
            {/* Top Section - 65 Years Celebration */}
            <div className="bg-white p-4 sm:p-6 md:p-8 lg:p-12 text-center border-b-2 border-gray-200">
              <div className="mb-4 sm:mb-6">
                <div className="flex items-center justify-center mb-4 sm:mb-6">
                  <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold text-gray-900">
                    <span className="text-red-600">65</span>
                  </div>
                </div>
                <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-900 uppercase mb-2 sm:mb-3 md:mb-4">YEARS</div>
                <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-700 font-semibold px-2">
                  CELEBRATING 65 YEARS OF CULTIVATING THE WORLD
                </p>
              </div>
            </div>

            {/* Bottom Section - Tractors Information */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Left Side - Information */}
              <div className="bg-white p-4 sm:p-6 md:p-8 lg:p-12">
                <div className="mb-4 sm:mb-6">
                  <h4 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-black mb-2 sm:mb-3 md:mb-4">MASSEY FERGUSON</h4>
                  <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-gray-800 mb-3 sm:mb-4 md:mb-6">
                    खेत में मैसी, दिल में टीएफई
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-gray-600 italic mb-2 sm:mb-3 md:mb-4">
                    "KHET MEIN MASSEY DIL MEIN TAFE"
                  </p>
                  <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-4 sm:mb-5 md:mb-6">
                    Massey in the field, TAFE in the heart.
                  </p>
                </div>

                <div className="space-y-2 sm:space-y-3 md:space-y-4 mb-4 sm:mb-5 md:mb-6">
                  <div className="bg-gray-900 text-white p-3 sm:p-4 rounded-lg">
                    <p className="text-sm sm:text-base md:text-lg font-semibold">TAFE - Tractors and Farm Equipment Limited</p>
                  </div>
                  <div className="bg-gray-800 text-white p-3 sm:p-4 rounded-lg">
                    <p className="text-sm sm:text-base md:text-lg font-semibold">Massey Ferguson Tractors</p>
                    <p className="text-xs sm:text-sm text-gray-300 mt-1 sm:mt-2">241 DI and other models</p>
                  </div>
                </div>

                <div className="bg-gray-50 p-4 sm:p-5 md:p-6 rounded-lg shadow-lg border-2 border-gray-200">
                  <h4 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-2 sm:mb-3">Partnership Highlights</h4>
                  <ul className="space-y-1 sm:space-y-2 text-xs sm:text-sm md:text-base text-gray-700">
                    <li className="flex items-start">
                      <span className="text-gray-900 font-bold mr-2">•</span>
                      <span>65 Years of Excellence in Agriculture</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-gray-900 font-bold mr-2">•</span>
                      <span>Massey Ferguson Tractors Distribution</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-gray-900 font-bold mr-2">•</span>
                      <span>Committed to Cultivating the World</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Right Side - Tractor Images */}
              <div className="bg-white p-4 sm:p-6 md:p-8 lg:p-12 flex flex-col items-center justify-center space-y-4 sm:space-y-5 md:space-y-6">
                <div className="w-full">
                  <img
                    src="https://www.tafe.com/img/tafe-tractor-new.webp"
                    alt="TAFE Tractor"
                    className="w-full h-auto rounded-lg shadow-lg object-contain"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://via.placeholder.com/600x400/DC2626/FFFFFF?text=TAFE+Tractor';
                    }}
                  />
                </div>
                <div className="w-full">
                  <img
                    src="https://www.tafe.com/img/imt-tractor.webp"
                    alt="IMT Tractor"
                    className="w-full h-auto rounded-lg shadow-lg object-contain"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://via.placeholder.com/600x400/DC2626/FFFFFF?text=IMT+Tractor';
                    }}
                  />
                </div>
                <div className="bg-gray-900 text-white p-4 sm:p-5 md:p-6 rounded-lg w-full text-center">
                  <p className="text-sm sm:text-base md:text-lg font-semibold">Tractors for Every Field</p>
                  <p className="text-xs sm:text-sm text-gray-300 mt-1 sm:mt-2">Powering Agriculture Since 1958</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black uppercase mb-3 sm:mb-4 md:mb-6 tracking-tight">ABOUT US</h2>
              <h3 className="text-xl sm:text-2xl font-semibold mb-3 sm:mb-4 md:mb-6 text-gray-800">Our Story</h3>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-3 sm:mb-4 leading-relaxed">
                Founded in 1965 at Vijayawada by Late Harvinder Singh Sahni, Sahni Group has grown into a diversified business with interests in fuel retail, lubricants distribution, aftermarket sales, institutional supplies, and vehicle dealerships.
              </p>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-3 sm:mb-4 leading-relaxed">
                With operations across Andhra Pradesh and Telangana, the group employs 250+ people and partners with leading global brands.
              </p>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 sm:mb-8 leading-relaxed">
                Over six decades, Sahni Group has evolved from a single venture into a diversified conglomerate spanning critical sectors of the automotive and energy industries, serving both retail customers and major institutional clients with equal dedication.
              </p>
              <button 
                onClick={() => {
                  if (setCurrentPage) {
                    setCurrentPage('about');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="bg-gray-900 hover:bg-black text-white px-6 py-3 sm:px-8 sm:py-4 font-semibold text-base sm:text-lg transition-all duration-300 flex items-center group shadow-lg hover:shadow-xl w-full sm:w-auto justify-center"
              >
                EXPLORE NOW
                <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
              </button>
            </div>
            <div className="relative cursor-pointer group" onClick={() => {
              if (setCurrentPage) {
                setCurrentPage('about');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}>
              <img
                src="/images/aboutus.png"
                alt="Sahni Group - Our Story"
                className="w-full h-auto rounded-xl sm:rounded-2xl shadow-2xl object-contain group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900/90 to-transparent p-3 sm:p-4 rounded-b-xl sm:rounded-b-2xl">
                <div className="grid grid-cols-2 gap-2 sm:gap-3 md:gap-4">
                  <div className="bg-white/20 backdrop-blur-sm text-white p-2 sm:p-3 rounded-lg text-center border border-white/30">
                    <div className="text-lg sm:text-xl md:text-2xl font-bold mb-1">60+</div>
                    <div className="text-xs text-gray-200">Years Experience</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm text-white p-2 sm:p-3 rounded-lg text-center border border-white/30">
                    <div className="text-lg sm:text-xl md:text-2xl font-bold mb-1">250+</div>
                    <div className="text-xs text-gray-200">Skilled Professionals</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Sahni Difference Section */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-12 md:mb-16 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black uppercase tracking-tight">THE SAHNI DIFFERENCE</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {[
              { icon: '✓', title: 'A.S.E Certified', description: 'Professional certification' },
              { icon: '★', title: '60+ Years of Excellence', description: 'Decades of experience' },
              { icon: '🛡️', title: '3 Year Warranty', description: 'Comprehensive coverage' },
              { icon: '✓', title: '35-Point Inspection', description: 'Quality assurance' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl sm:text-4xl md:text-5xl mb-3 sm:mb-4">{item.icon}</div>
                <h3 className="text-base sm:text-lg md:text-xl font-bold text-gray-900 mb-1 sm:mb-2">{item.title}</h3>
                <p className="text-sm sm:text-base text-gray-600">{item.description}</p>
                    </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
            {[
              { number: '60+', label: 'Years Experience', delay: '0s' },
              { number: '250+', label: 'Skilled Professionals', delay: '0.2s' },
            ].map((stat, index) => (
                <div
                  key={index}
                ref={(el) => (scrollRevealRefs.current[18 + index] = el)}
                className="scroll-reveal"
              >
                <div className="bg-gray-900 text-white p-6 sm:p-8 md:p-10 lg:p-12 text-center shadow-xl hover:shadow-2xl transition-all duration-300">
                  <div className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-3 sm:mb-4 text-white">
                    {stat.number}
                  </div>
                  <div className="text-base sm:text-lg md:text-xl font-semibold text-gray-300 uppercase tracking-wide">{stat.label}</div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* Book an Appointment Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-gray-50 via-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 md:gap-12 lg:gap-16">
            {/* Left Side - Form */}
            <div className="bg-white rounded-xl shadow-2xl p-6 sm:p-8 md:p-10 border border-gray-100">
              <div className="mb-6 sm:mb-8">
                <div className="flex items-center mb-4">
                  <div className="bg-red-600 p-3 rounded-lg mr-4">
                    <Calendar className="text-white" size={28} />
                  </div>
                  <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 uppercase tracking-tight">BOOK AN APPOINTMENT</h2>
                </div>
                <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
                  We are your trusted single-source vehicle customization center. Book your appointment today!
                </p>
              </div>
              
              <form 
                className="space-y-4 sm:space-y-5"
                onSubmit={(e) => {
                  e.preventDefault();
                  
                  // Format message for WhatsApp
                  const message = `*BOOK AN APPOINTMENT REQUEST*\n\n` +
                    `*Name:* ${appointmentForm.name}\n` +
                    `*Email:* ${appointmentForm.email}\n` +
                    (appointmentForm.phone ? `*Contact:* ${appointmentForm.phone}\n` : '') +
                    `*Requirement:*\n${appointmentForm.requirement}\n\n` +
                    `_This message was sent from the Sahni Group website._`;
                  
                  // Encode message for URL
                  const encodedMessage = encodeURIComponent(message);
                  
                  // WhatsApp number: +919848529755
                  const whatsappUrl = `https://wa.me/919848529755?text=${encodedMessage}`;
                  
                  // Open WhatsApp in new tab
                  window.open(whatsappUrl, '_blank');
                  
                  // Reset form
                  setAppointmentForm({
                    name: '',
                    email: '',
                    phone: '',
                    requirement: '',
                  });
                }}
              >
                <div className="relative">
                  <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="text"
                    placeholder="Full Name*"
                    required
                    value={appointmentForm.name}
                    onChange={(e) => setAppointmentForm({ ...appointmentForm, name: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 sm:py-4 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition-all duration-300 text-sm sm:text-base bg-gray-50 focus:bg-white"
                  />
                </div>
                
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="email"
                    placeholder="Email*"
                    required
                    value={appointmentForm.email}
                    onChange={(e) => setAppointmentForm({ ...appointmentForm, email: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 sm:py-4 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition-all duration-300 text-sm sm:text-base bg-gray-50 focus:bg-white"
                  />
                </div>
                
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                  <input
                    type="tel"
                    placeholder="Contact number"
                    value={appointmentForm.phone}
                    onChange={(e) => setAppointmentForm({ ...appointmentForm, phone: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 sm:py-4 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition-all duration-300 text-sm sm:text-base bg-gray-50 focus:bg-white"
                  />
                </div>
                
                <div className="relative">
                  <MessageSquare className="absolute left-4 top-4 text-gray-400" size={20} />
                  <textarea
                    placeholder="Share your requirement with us*"
                    rows={5}
                    required
                    value={appointmentForm.requirement}
                    onChange={(e) => setAppointmentForm({ ...appointmentForm, requirement: e.target.value })}
                    className="w-full pl-12 pr-4 py-3 sm:py-4 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition-all duration-300 text-sm sm:text-base resize-none bg-gray-50 focus:bg-white"
                  ></textarea>
                </div>
                
                <button
                  type="submit"
                  className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white px-8 py-4 sm:py-5 font-bold text-base sm:text-lg transition-all duration-300 w-full rounded-lg shadow-lg hover:shadow-2xl flex items-center justify-center group transform hover:scale-[1.02]"
                >
                  SUBMIT
                  <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                </button>
              </form>
            </div>
            
            {/* Right Side - Contact Information */}
            <div className="flex flex-col justify-center space-y-6 sm:space-y-8">
              {/* Address Card */}
              <div className="bg-white rounded-xl shadow-xl p-6 sm:p-8 border-l-4 border-red-600 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-red-100 p-3 rounded-lg mr-4">
                    <MapPin className="text-red-600" size={24} />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 uppercase tracking-wide">ADDRESS</h3>
                </div>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=48-16-7%2F5A+Mahanadu+Road+Vijayawada+520008"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base sm:text-lg text-gray-700 hover:text-red-600 transition-colors leading-relaxed block"
                >
                  #48-16-7/5A, Mahanadu Road,<br />
                  Vijayawada - 520008,<br />
                  Andhra Pradesh, India
                </a>
              </div>
              
              {/* Contact Card */}
              <div className="bg-white rounded-xl shadow-xl p-6 sm:p-8 border-l-4 border-blue-600 hover:shadow-2xl transition-all duration-300">
                <div className="flex items-center mb-4">
                  <div className="bg-blue-100 p-3 rounded-lg mr-4">
                    <Phone className="text-blue-600" size={24} />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 uppercase tracking-wide">CONTACT US</h3>
                </div>
                <div className="space-y-3">
                  <a
                    href="tel:+919848529755"
                    className="flex items-center text-base sm:text-lg text-gray-700 hover:text-blue-600 transition-colors"
                  >
                    <Phone size={18} className="mr-3 text-gray-400" />
                    +91 98485 29755
                  </a>
                  <a
                    href="mailto:sahniauto@gmail.com"
                    className="flex items-center text-base sm:text-lg text-gray-700 hover:text-blue-600 transition-colors"
                  >
                    <Mail size={18} className="mr-3 text-gray-400" />
                    sahniauto@gmail.com
                  </a>
                </div>
              </div>
              
              {/* Hours Card */}
              <div className="bg-gradient-to-br from-red-50 to-gray-50 rounded-xl shadow-xl p-6 sm:p-8 border-2 border-red-100">
                <div className="flex items-center mb-4">
                  <div className="bg-red-600 p-3 rounded-lg mr-4">
                    <Calendar className="text-white" size={24} />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 uppercase tracking-wide">BUSINESS HOURS</h3>
                </div>
                <div className="space-y-2 text-base sm:text-lg text-gray-700">
                  <p className="font-semibold">Monday - Saturday</p>
                  <p className="text-gray-600">9:00 AM - 7:00 PM</p>
                  <p className="font-semibold mt-4">Sunday</p>
                  <p className="text-gray-600">Closed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

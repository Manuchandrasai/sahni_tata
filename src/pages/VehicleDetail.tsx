import { useState, useEffect } from 'react';
import { Car, ArrowLeft, ArrowRight, Phone, Mail, Calendar, MapPin, ChevronRight, Heart, CheckCircle2, Lock, Share2, MoreVertical, Eye, MessageSquare, Download, FileText } from 'lucide-react';
import { getVehicleById, Vehicle } from '../data/tataVehicles';

interface VehicleDetailProps {
  vehicleId: number;
  onBack: () => void;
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

export default function VehicleDetail({ vehicleId, onBack }: VehicleDetailProps) {
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setImageError(false);
    setSelectedImageIndex(0);
    getVehicleById(vehicleId).then(setVehicle);
  }, [vehicleId]);

  // Handle case when vehicle is not found
  if (!vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Vehicle Not Found</h2>
          <p className="text-gray-600 mb-4">Vehicle ID: {vehicleId}</p>
          <button
            onClick={onBack}
            className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            Go Back to Vehicles
          </button>
        </div>
      </div>
    );
  }

  // Ensure we have images
  const vehicleImages = vehicle.images && vehicle.images.length > 0 ? vehicle.images : [];
  const currentImage = vehicleImages[selectedImageIndex] || (vehicleImages.length > 0 ? vehicleImages[0] : '');

  const nextImage = () => {
    if (vehicleImages.length > 0) {
      setSelectedImageIndex((prev) => (prev + 1) % vehicleImages.length);
    }
  };

  const prevImage = () => {
    if (vehicleImages.length > 0) {
      setSelectedImageIndex((prev) => (prev - 1 + vehicleImages.length) % vehicleImages.length);
    }
  };

  const getPriceDisplay = (priceString?: string) => {
    if (!priceString) return { total: 'Contact Us', monthly: '' };
    const match = priceString.match(/₹([\d.]+)\s*Lakh/);
    if (match) {
      const lakhs = parseFloat(match[1]);
      const total = `₹${(lakhs * 100000).toLocaleString('en-IN')}`;
      const monthly = `₹${Math.round((lakhs * 100000) / 60).toLocaleString('en-IN')}/month`;
      return { total, monthly };
    }
    return { total: priceString, monthly: '' };
  };

  const priceDisplay = getPriceDisplay(vehicle.price);

  return (
    <div className="bg-white">
      {/* Header with Back Button */}
      <section className="bg-gray-900 text-white py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={onBack}
            className="flex items-center text-white hover:text-red-400 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Vehicles
          </button>
        </div>
      </section>

      {/* Vehicle Images Gallery */}
      <section className="relative bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Image */}
            <div className="lg:col-span-2">
          <div className="relative h-[500px] md:h-[600px] rounded-2xl overflow-hidden bg-white shadow-2xl">
            {currentImage && !imageError ? (
              <img
                src={encodeImagePath(currentImage)}
                alt={`${vehicle.name} - View ${selectedImageIndex + 1}`}
                className="w-full h-full object-contain"
                onError={() => {
                  setImageError(true);
                }}
                onLoad={() => {
                  setImageError(false);
                }}
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-500">
                <div className="text-center">
                  <div>{currentImage ? 'Image not found' : 'No Image Available'}</div>
                  {currentImage && (
                    <div className="text-sm mt-2 text-gray-400">{vehicle.name}</div>
                  )}
                </div>
              </div>
            )}

            {/* Image Navigation */}
            {vehicleImages.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-4 rounded-full transition-colors shadow-lg z-10"
                >
                  <ArrowLeft size={24} className="text-gray-900" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-4 rounded-full transition-colors shadow-lg z-10"
                >
                  <ArrowRight size={24} className="text-gray-900" />
                </button>
                  </>
                )}

                {/* Favorite Button */}
                <button
                  onClick={() => setIsFavorite(!isFavorite)}
                  className="absolute top-4 right-4 bg-white/90 hover:bg-white p-3 rounded-full shadow-lg transition-all z-10"
                >
                  <Heart 
                    size={24} 
                    className={isFavorite ? 'text-red-600 fill-red-600' : 'text-gray-600'} 
                  />
                </button>
                </div>

                {/* Thumbnail Gallery */}
              {vehicleImages.length > 1 && (
                <div className="grid grid-cols-4 gap-3 mt-4">
                  {vehicleImages.slice(0, 4).map((image, index) => {
                    // Extract image name from path
                    const imageName = image.split('/').pop()?.replace(/\.(png|jpg|jpeg|webp)$/i, '') || `Image ${index + 1}`;
                    const displayName = imageName.replace(/[-_]/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
                    
                    return (
                      <div key={index} className="flex flex-col">
                        <button
                          onClick={() => setSelectedImageIndex(index)}
                          className={`relative h-24 rounded-lg overflow-hidden border-2 transition-all ${
                            index === selectedImageIndex
                              ? 'border-red-600 scale-105'
                              : 'border-gray-200 hover:border-gray-400'
                          }`}
                        >
                          <img
                            src={encodeImagePath(image)}
                            alt={`${vehicle.name} - ${displayName}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                        <span className="text-xs text-gray-600 mt-1 text-center truncate" title={displayName}>
                          {displayName}
                        </span>
                      </div>
                    );
                  })}
                  {vehicleImages.length > 4 && (
                    <div className="flex flex-col">
                      <div className="relative h-24 rounded-lg overflow-hidden border-2 border-gray-200 bg-gray-100 flex items-center justify-center">
                        <span className="text-gray-600 font-semibold">+{vehicleImages.length - 4}</span>
                      </div>
                      <span className="text-xs text-gray-600 mt-1 text-center">More</span>
                    </div>
                  )}
                </div>
              )}

              {/* Owner Reviews Box */}
              <div className="mt-6 bg-white rounded-xl p-6 border-2 border-gray-200">
                <div className="flex items-center gap-4">
                  <MessageSquare className="text-red-600" size={32} />
                  <div>
                    <h3 className="text-lg font-bold text-gray-900">Opinions of {vehicle.name} owners</h3>
                    <p className="text-sm text-gray-600">56 short reviews</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar - Price Info, VIN Report, Statistics */}
            <div className="lg:col-span-1 space-y-6">
              {/* Price Information Card */}
              <div className="bg-gray-50 rounded-2xl p-6 border-2 border-gray-200 sticky top-24">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">{vehicle.name}</h3>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                      <Heart size={20} className={isFavorite ? 'text-red-600 fill-red-600' : 'text-gray-600'} />
                    </button>
                    <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                      <Share2 size={20} className="text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                      <MoreVertical size={20} className="text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <div className="text-4xl font-bold text-gray-900 mb-2">{priceDisplay.total}</div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                      Above estimate by 8%
                    </span>
                  </div>
                  {priceDisplay.monthly && (
                    <div className="text-lg text-gray-600">{priceDisplay.monthly}</div>
                  )}
                  <div className="flex items-center gap-2 mt-2 text-gray-600">
                    <Eye size={16} />
                    <span className="text-sm">344 Today</span>
                  </div>
                </div>

                {/* Financing */}
                <button className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-purple-700 transition-colors mb-6">
                  On credit from ₹{Math.round(parseFloat(priceDisplay.total.replace(/[₹,]/g, '')) / 60 / 1000)}K/month
                </button>

                {/* VIN Report Section */}
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-4">VIN Report</h4>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-gray-700">
                      <CheckCircle2 size={18} className="text-green-600 mr-2" />
                      <span className="text-sm">Characteristics match the TPC</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <CheckCircle2 size={18} className="text-green-600 mr-2" />
                      <span className="text-sm">2 registration record</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <CheckCircle2 size={18} className="text-green-600 mr-2" />
                      <span className="text-sm">Not wanted</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <CheckCircle2 size={18} className="text-green-600 mr-2" />
                      <span className="text-sm">No damage</span>
                    </div>
                    <div className="flex items-center text-gray-500">
                      <Lock size={18} className="mr-2" />
                      <span className="text-sm">1 previous announcement</span>
                    </div>
                    <div className="flex items-center text-gray-500">
                      <Lock size={18} className="mr-2" />
                      <span className="text-sm">1 entry in the mileage history</span>
                    </div>
                    <div className="flex items-center text-gray-500">
                      <Lock size={18} className="mr-2" />
                      <span className="text-sm">Checking the availability of collateral</span>
                    </div>
                  </div>
                  <button className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
                    Get the full report
                  </button>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-6">Book This Vehicle</h3>

                {/* Action Buttons */}
                <div className="space-y-4 mb-6">
                  <button className="w-full bg-red-600 text-white py-4 px-6 rounded-lg font-bold text-lg hover:bg-red-700 transition-colors flex items-center justify-center group">
                    <Calendar className="mr-2" size={20} />
                    Booking Now
                    <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                  </button>

                  <button className="w-full bg-white text-red-600 py-4 px-6 rounded-lg font-bold text-lg border-2 border-red-600 hover:bg-red-50 transition-colors flex items-center justify-center">
                    <Phone className="mr-2" size={20} />
                    Contact Seller
                  </button>

                  <button className="w-full bg-white text-gray-700 py-4 px-6 rounded-lg font-semibold border-2 border-gray-300 hover:bg-gray-50 transition-colors flex items-center justify-center">
                    <Mail className="mr-2" size={20} />
                    Get Quote
            </button>
                </div>

                {/* Contact Info */}
                <div className="border-t border-gray-300 pt-6">
                  <h4 className="font-bold text-gray-900 mb-4">Contact Information</h4>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Phone size={18} className="text-red-600 mr-3" />
                      <a href="tel:+919848529755" className="text-gray-700 hover:text-red-600">
                        +91 98485 29755
                      </a>
                    </div>
                    <div className="flex items-center">
                      <Mail size={18} className="text-red-600 mr-3" />
                      <a href="mailto:sahniauto@gmail.com" className="text-gray-700 hover:text-red-600">
                        sahniauto@gmail.com
                      </a>
                    </div>
                    <div className="flex items-start">
                      <MapPin size={18} className="text-red-600 mr-3 mt-1" />
                      <span className="text-gray-700 text-sm">
                        55-7-49 Sahni Complex J, Autonagar, Vijayawada
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="border-t border-gray-300 pt-6 mt-6">
                  <div className="space-y-3">
                    {vehicle.specs.seating && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Seating:</span>
                        <span className="font-semibold text-gray-900">{vehicle.specs.seating}</span>
                      </div>
                    )}
                    {vehicle.specs.fuelType && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Fuel Type:</span>
                        <span className="font-semibold text-gray-900">{vehicle.specs.fuelType}</span>
                      </div>
                    )}
                    {vehicle.specs.transmission && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Transmission:</span>
                        <span className="font-semibold text-gray-900">
                          {typeof vehicle.specs.transmission === 'string' && vehicle.specs.transmission.includes('Manual') ? 'Manual' : 'Automatic'}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vehicle Details - Premium Car Configurator Layout */}
      <section className="py-12 bg-white" style={{ background: '#f5f5f5' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Vehicle Image */}
            <div className="flex items-center justify-center">
              <div className="relative w-full h-[600px] bg-white rounded-lg overflow-hidden shadow-sm" style={{ background: '#ffffff' }}>
                {currentImage && !imageError ? (
                  <img
                    src={encodeImagePath(currentImage)}
                    alt={`${vehicle.name} - View ${selectedImageIndex + 1}`}
                    className="w-full h-full object-contain"
                    onError={() => {
                      setImageError(true);
                    }}
                    onLoad={() => {
                      setImageError(false);
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-200 text-gray-500">
                    <div className="text-center">
                      <div>{currentImage ? 'Image not found' : 'No Image Available'}</div>
                      {currentImage && (
                        <div className="text-sm mt-2 text-gray-400">{vehicle.name}</div>
                      )}
                    </div>
                  </div>
                )}

                {/* Image Navigation */}
                {vehicleImages.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full transition-colors shadow-lg z-10"
                    >
                      <ArrowLeft size={20} className="text-gray-900" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white p-3 rounded-full transition-colors shadow-lg z-10"
                    >
                      <ArrowRight size={20} className="text-gray-900" />
                    </button>
                  </>
                )}
              </div>
            </div>

            {/* Right Column - Specifications Panel */}
            <div>
              <h2 className="text-xl font-semibold text-gray-900 mb-6" style={{ fontFamily: 'system-ui, -apple-system, sans-serif', fontWeight: 500 }}>Specifications</h2>
              
              {/* Clean Specifications Panel - Matching Premium Interface */}
              <div className="bg-white p-6 rounded-lg shadow-sm" style={{ background: '#ffffff' }}>
                  {/* Engine and Performance Section */}
                  {(vehicle.specs.engine || vehicle.specs.power || vehicle.specs.torque || vehicle.specs.transmission || vehicle.specs.maxSpeed) && (
                    <div className="mb-6">
                      <h3 className="text-xs font-semibold text-gray-900 mb-3 uppercase" style={{ fontSize: '11px', letterSpacing: '1.2px', fontWeight: 600, color: '#1a1a1a' }}>Engine and performance</h3>
                      <div style={{ background: '#ffffff' }}>
                        {vehicle.specs.engine && (
                          <div className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid #e5e5e5', paddingLeft: '0', paddingRight: '0' }}>
                            <span style={{ fontSize: '13px', color: '#4a4a4a', fontWeight: 400 }}>Engine</span>
                            <span style={{ fontSize: '13px', color: '#1a1a1a', fontWeight: 600, textAlign: 'right' }}>{vehicle.specs.engine}</span>
                          </div>
                        )}
                        {vehicle.specs.power && (
                          <div className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid #e5e5e5', paddingLeft: '0', paddingRight: '0' }}>
                            <span style={{ fontSize: '13px', color: '#4a4a4a', fontWeight: 400 }}>Power</span>
                            <span style={{ fontSize: '13px', color: '#1a1a1a', fontWeight: 600, textAlign: 'right' }}>{vehicle.specs.power}</span>
                          </div>
                        )}
                        {vehicle.specs.torque && (
                          <div className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid #e5e5e5', paddingLeft: '0', paddingRight: '0' }}>
                            <span style={{ fontSize: '13px', color: '#4a4a4a', fontWeight: 400 }}>Torque</span>
                            <span style={{ fontSize: '13px', color: '#1a1a1a', fontWeight: 600, textAlign: 'right' }}>{vehicle.specs.torque}</span>
                          </div>
                        )}
                        {vehicle.specs.transmission && (
                          <div className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid #e5e5e5', paddingLeft: '0', paddingRight: '0' }}>
                            <span style={{ fontSize: '13px', color: '#4a4a4a', fontWeight: 400 }}>Transmission</span>
                            <span style={{ fontSize: '13px', color: '#1a1a1a', fontWeight: 600, textAlign: 'right' }}>{vehicle.specs.transmission}</span>
                          </div>
                        )}
                        {vehicle.specs.maxSpeed && (
                          <div className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid #e5e5e5', paddingLeft: '0', paddingRight: '0' }}>
                            <span style={{ fontSize: '13px', color: '#4a4a4a', fontWeight: 400 }}>Maximum Speed</span>
                            <span style={{ fontSize: '13px', color: '#1a1a1a', fontWeight: 600, textAlign: 'right' }}>{vehicle.specs.maxSpeed}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Fuel and Emissions Section */}
                  {(vehicle.specs.fuelType || vehicle.specs.mileage || vehicle.specs.fuelTank) && (
                    <div className="mb-6">
                      <h3 className="text-xs font-semibold text-gray-900 mb-3 uppercase" style={{ fontSize: '11px', letterSpacing: '1.2px', fontWeight: 600, color: '#1a1a1a' }}>Fuel and emissions</h3>
                      <div style={{ background: '#ffffff' }}>
                        {vehicle.specs.fuelType && (
                          <div className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid #e5e5e5', paddingLeft: '0', paddingRight: '0' }}>
                            <span style={{ fontSize: '13px', color: '#4a4a4a', fontWeight: 400 }}>Fuel Type</span>
                            <span style={{ fontSize: '13px', color: '#1a1a1a', fontWeight: 600, textAlign: 'right' }}>{vehicle.specs.fuelType}</span>
                          </div>
                        )}
                        {vehicle.specs.mileage && (
                          <div className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid #e5e5e5', paddingLeft: '0', paddingRight: '0' }}>
                            <span style={{ fontSize: '13px', color: '#4a4a4a', fontWeight: 400 }}>Combined fuel consumption</span>
                            <span style={{ fontSize: '13px', color: '#1a1a1a', fontWeight: 600, textAlign: 'right' }}>{vehicle.specs.mileage}</span>
                          </div>
                        )}
                        {vehicle.specs.fuelTank && (
                          <div className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid #e5e5e5', paddingLeft: '0', paddingRight: '0' }}>
                            <span style={{ fontSize: '13px', color: '#4a4a4a', fontWeight: 400 }}>Fuel Tank Capacity</span>
                            <span style={{ fontSize: '13px', color: '#1a1a1a', fontWeight: 600, textAlign: 'right' }}>{vehicle.specs.fuelTank}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Dimensions Section */}
                  {(vehicle.specs.length || vehicle.specs.width || vehicle.specs.height || vehicle.specs.wheelbase || vehicle.specs.groundClearance) && (
                    <div className="mb-6">
                      <h3 className="text-xs font-semibold text-gray-900 mb-3 uppercase" style={{ fontSize: '11px', letterSpacing: '1.2px', fontWeight: 600, color: '#1a1a1a' }}>Dimensions</h3>
                      <div style={{ background: '#ffffff' }}>
                        {vehicle.specs.length && (
                          <div className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid #e5e5e5', paddingLeft: '0', paddingRight: '0' }}>
                            <span style={{ fontSize: '13px', color: '#4a4a4a', fontWeight: 400 }}>Length</span>
                            <span style={{ fontSize: '13px', color: '#1a1a1a', fontWeight: 600, textAlign: 'right' }}>{vehicle.specs.length}</span>
                          </div>
                        )}
                        {vehicle.specs.width && (
                          <div className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid #e5e5e5', paddingLeft: '0', paddingRight: '0' }}>
                            <span style={{ fontSize: '13px', color: '#4a4a4a', fontWeight: 400 }}>Width</span>
                            <span style={{ fontSize: '13px', color: '#1a1a1a', fontWeight: 600, textAlign: 'right' }}>{vehicle.specs.width}</span>
                          </div>
                        )}
                        {vehicle.specs.height && (
                          <div className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid #e5e5e5', paddingLeft: '0', paddingRight: '0' }}>
                            <span style={{ fontSize: '13px', color: '#4a4a4a', fontWeight: 400 }}>Height</span>
                            <span style={{ fontSize: '13px', color: '#1a1a1a', fontWeight: 600, textAlign: 'right' }}>{vehicle.specs.height}</span>
                          </div>
                        )}
                        {vehicle.specs.wheelbase && (
                          <div className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid #e5e5e5', paddingLeft: '0', paddingRight: '0' }}>
                            <span style={{ fontSize: '13px', color: '#4a4a4a', fontWeight: 400 }}>Wheelbase</span>
                            <span style={{ fontSize: '13px', color: '#1a1a1a', fontWeight: 600, textAlign: 'right' }}>{vehicle.specs.wheelbase}</span>
                          </div>
                        )}
                        {vehicle.specs.groundClearance && (
                          <div className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid #e5e5e5', paddingLeft: '0', paddingRight: '0' }}>
                            <span style={{ fontSize: '13px', color: '#4a4a4a', fontWeight: 400 }}>Ground Clearance</span>
                            <span style={{ fontSize: '13px', color: '#1a1a1a', fontWeight: 600, textAlign: 'right' }}>{vehicle.specs.groundClearance}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Capacity Section */}
                  {(vehicle.specs.seating || vehicle.specs.payload || vehicle.specs.gvw || vehicle.specs.cargoVolume) && (
                    <div className="mb-6">
                      <h3 className="text-xs font-semibold text-gray-900 mb-3 uppercase" style={{ fontSize: '11px', letterSpacing: '1.2px', fontWeight: 600, color: '#1a1a1a' }}>Capacity</h3>
                      <div style={{ background: '#ffffff' }}>
                        {vehicle.specs.seating && (
                          <div className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid #e5e5e5', paddingLeft: '0', paddingRight: '0' }}>
                            <span style={{ fontSize: '13px', color: '#4a4a4a', fontWeight: 400 }}>Seating Capacity</span>
                            <span style={{ fontSize: '13px', color: '#1a1a1a', fontWeight: 600, textAlign: 'right' }}>{vehicle.specs.seating}</span>
                          </div>
                        )}
                        {vehicle.specs.payload && (
                          <div className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid #e5e5e5', paddingLeft: '0', paddingRight: '0' }}>
                            <span style={{ fontSize: '13px', color: '#4a4a4a', fontWeight: 400 }}>Payload</span>
                            <span style={{ fontSize: '13px', color: '#1a1a1a', fontWeight: 600, textAlign: 'right' }}>{vehicle.specs.payload}</span>
                          </div>
                        )}
                        {vehicle.specs.gvw && (
                          <div className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid #e5e5e5', paddingLeft: '0', paddingRight: '0' }}>
                            <span style={{ fontSize: '13px', color: '#4a4a4a', fontWeight: 400 }}>Gross Vehicle Weight (GVW)</span>
                            <span style={{ fontSize: '13px', color: '#1a1a1a', fontWeight: 600, textAlign: 'right' }}>{vehicle.specs.gvw}</span>
                          </div>
                        )}
                        {vehicle.specs.cargoVolume && (
                          <div className="flex justify-between items-center py-2" style={{ borderBottom: '1px solid #e5e5e5', paddingLeft: '0', paddingRight: '0' }}>
                            <span style={{ fontSize: '13px', color: '#4a4a4a', fontWeight: 400 }}>Cargo Volume</span>
                            <span style={{ fontSize: '13px', color: '#1a1a1a', fontWeight: 600, textAlign: 'right' }}>{vehicle.specs.cargoVolume}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                {/* Technical Special Equipment Link */}
                {vehicle.features && vehicle.features.length > 0 && (
                  <div className="mt-4 pt-4" style={{ borderTop: '1px solid #d1d1d1' }}>
                    <a href="#features" style={{ fontSize: '12px', color: '#0066cc', fontWeight: 500, textDecoration: 'none' }} className="hover:underline">
                      Technic Special Equipment
                    </a>
                  </div>
                )}

                {/* PDF Catalogue Download Button */}
                <div className="mt-6 pt-6" style={{ borderTop: '1px solid #d1d1d1' }}>
                  <button 
                    onClick={() => {
                      // Generate PDF path based on vehicle name
                      const pdfPath = `/catalogues/${vehicle.name.replace(/\s+/g, '_')}.pdf`;
                      // Open PDF in new tab or download
                      window.open(pdfPath, '_blank');
                    }}
                    className="w-full flex items-center justify-center gap-2 bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    <Download size={18} />
                    <FileText size={18} />
                    <span>Download Catalogue (PDF)</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Vehicle Name & Description */}
          <div className="mt-8 mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">{vehicle.name}</h1>
            <p className="text-lg text-gray-700 leading-relaxed">{vehicle.description}</p>
          </div>

          {/* Features */}
          {vehicle.features && vehicle.features.length > 0 && (
            <div id="features" className="mb-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                <Car className="mr-3 text-red-600" size={32} />
                Key Features
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {vehicle.features.map((feature, index) => (
                  <div key={index} className="flex items-center bg-gradient-to-r from-gray-50 to-red-50 p-5 rounded-xl border-2 border-gray-200 hover:border-red-600 transition-all card-hover">
                    <div className="bg-red-600 p-2 rounded-full mr-4">
                      <ChevronRight size={20} className="text-white" />
                    </div>
                    <span className="text-gray-800 font-semibold text-lg">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Sidebar - Booking & Contact */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1 space-y-6">
              {/* Price Information Card */}
              <div className="bg-gray-50 rounded-2xl p-6 border-2 border-gray-200 sticky top-24">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl font-bold text-gray-900">{vehicle.name}</h3>
                  <div className="flex gap-2">
                    <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                      <Heart size={20} className={isFavorite ? 'text-red-600 fill-red-600' : 'text-gray-600'} />
                    </button>
                    <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                      <Share2 size={20} className="text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
                      <MoreVertical size={20} className="text-gray-600" />
                    </button>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <div className="text-4xl font-bold text-gray-900 mb-2">{priceDisplay.total}</div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                      Above estimate by 8%
                    </span>
                  </div>
                  {priceDisplay.monthly && (
                    <div className="text-lg text-gray-600">{priceDisplay.monthly}</div>
                  )}
                  <div className="flex items-center gap-2 mt-2 text-gray-600">
                    <Eye size={16} />
                    <span className="text-sm">344 Today</span>
                  </div>
                </div>

                {/* Financing */}
                <button className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-purple-700 transition-colors mb-6">
                  On credit from ₹{Math.round(parseFloat(priceDisplay.total.replace(/[₹,]/g, '')) / 60 / 1000)}K/month
                </button>

                {/* VIN Report Section */}
                <div className="mb-6">
                  <h4 className="text-lg font-bold text-gray-900 mb-4">VIN Report</h4>
                  <div className="space-y-3 mb-4">
                    <div className="flex items-center text-gray-700">
                      <CheckCircle2 size={18} className="text-green-600 mr-2" />
                      <span className="text-sm">Characteristics match the TPC</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <CheckCircle2 size={18} className="text-green-600 mr-2" />
                      <span className="text-sm">2 registration record</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <CheckCircle2 size={18} className="text-green-600 mr-2" />
                      <span className="text-sm">Not wanted</span>
                    </div>
                    <div className="flex items-center text-gray-700">
                      <CheckCircle2 size={18} className="text-green-600 mr-2" />
                      <span className="text-sm">No damage</span>
                    </div>
                    <div className="flex items-center text-gray-500">
                      <Lock size={18} className="mr-2" />
                      <span className="text-sm">1 previous announcement</span>
                    </div>
                    <div className="flex items-center text-gray-500">
                      <Lock size={18} className="mr-2" />
                      <span className="text-sm">1 entry in the mileage history</span>
                    </div>
                    <div className="flex items-center text-gray-500">
                      <Lock size={18} className="mr-2" />
                      <span className="text-sm">Checking the availability of collateral</span>
                    </div>
                  </div>
                  <button className="w-full bg-purple-600 text-white py-3 px-4 rounded-lg font-semibold hover:bg-purple-700 transition-colors">
                    Get the full report
                  </button>
                </div>

                <h3 className="text-2xl font-bold text-gray-900 mb-6">Book This Vehicle</h3>

                {/* Action Buttons */}
                <div className="space-y-4 mb-6">
                  <button className="w-full bg-red-600 text-white py-4 px-6 rounded-lg font-bold text-lg hover:bg-red-700 transition-colors flex items-center justify-center group">
                    <Calendar className="mr-2" size={20} />
                    Booking Now
                    <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
                  </button>

                  <button className="w-full bg-white text-red-600 py-4 px-6 rounded-lg font-bold text-lg border-2 border-red-600 hover:bg-red-50 transition-colors flex items-center justify-center">
                    <Phone className="mr-2" size={20} />
                    Contact Seller
                  </button>

                  <button className="w-full bg-white text-gray-700 py-4 px-6 rounded-lg font-semibold border-2 border-gray-300 hover:bg-gray-50 transition-colors flex items-center justify-center">
                    <Mail className="mr-2" size={20} />
                    Get Quote
                  </button>
                </div>

                {/* Contact Info */}
                <div className="border-t border-gray-300 pt-6">
                  <h4 className="font-bold text-gray-900 mb-4">Contact Information</h4>
                  <div className="space-y-3">
                    <div className="flex items-center">
                      <Phone size={18} className="text-red-600 mr-3" />
                      <a href="tel:+919848529755" className="text-gray-700 hover:text-red-600">
                        +91 98485 29755
                      </a>
                    </div>
                    <div className="flex items-center">
                      <Mail size={18} className="text-red-600 mr-3" />
                      <a href="mailto:sahniauto@gmail.com" className="text-gray-700 hover:text-red-600">
                        sahniauto@gmail.com
                      </a>
                    </div>
                    <div className="flex items-start">
                      <MapPin size={18} className="text-red-600 mr-3 mt-1" />
                      <span className="text-gray-700 text-sm">
                        55-7-49 Sahni Complex J, Autonagar, Vijayawada
                      </span>
                    </div>
                  </div>
                </div>

                {/* Quick Info */}
                <div className="border-t border-gray-300 pt-6 mt-6">
                  <div className="space-y-3">
                    {vehicle.specs.seating && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Seating:</span>
                        <span className="font-semibold text-gray-900">{vehicle.specs.seating}</span>
                      </div>
                    )}
                    {vehicle.specs.fuelType && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Fuel Type:</span>
                        <span className="font-semibold text-gray-900">{vehicle.specs.fuelType}</span>
                      </div>
                    )}
                    {vehicle.specs.transmission && (
                      <div className="flex items-center justify-between">
                        <span className="text-gray-600">Transmission:</span>
                        <span className="font-semibold text-gray-900">
                          {typeof vehicle.specs.transmission === 'string' && vehicle.specs.transmission.includes('Manual') ? 'Manual' : 'Automatic'}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Similar Vehicles Section */}
      {vehicle && (() => {
        // Get similar vehicles from the same category, excluding current vehicle
        const similarVehicles = getVehiclesByCategory(vehicle.category)
          .filter(v => v.id !== vehicle.id && v.images && v.images.length > 0)
          .slice(0, 3); // Limit to 3 similar vehicles
        
        // If no similar vehicles in same category, get any other vehicles
        const fallbackVehicles = similarVehicles.length === 0 
          ? tataVehicles.filter(v => v.id !== vehicle.id && v.images && v.images.length > 0).slice(0, 3)
          : similarVehicles;

        if (fallbackVehicles.length === 0) return null;

        return (
          <section className="py-12 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Similar Vehicles</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {fallbackVehicles.map((similarVehicle) => (
                  <div
                    key={similarVehicle.id}
                    className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 card-hover cursor-pointer"
                    onClick={() => {
                      window.location.href = `#vehicle-detail?vehicleId=${similarVehicle.id}`;
                    }}
                  >
                    <div className="relative h-48 bg-gray-100 overflow-hidden">
                      <img
                        src={encodeImagePath(similarVehicle.images[0])}
                        alt={similarVehicle.name}
                        className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=600&h=400&fit=crop';
                        }}
                      />
                    </div>
                    <div className="p-5">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{similarVehicle.name}</h3>
                      {similarVehicle.price && (
                        <div className="text-xl font-bold text-red-600">{similarVehicle.price}</div>
                      )}
                      {!similarVehicle.price && (
                        <div className="text-sm text-gray-600">View Details</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        );
      })()}
    </div>
  );
}


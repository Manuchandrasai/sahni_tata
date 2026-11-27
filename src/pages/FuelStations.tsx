import { useState, useEffect } from 'react';
import { Fuel, MapPin, Phone, Clock } from 'lucide-react';

interface FuelStation {
  id: number;
  name: string;
  location: string;
  address: string;
  phone?: string;
  image: string;
  features: string[];
}

interface FuelStationsProps {
  setCurrentPage?: (page: string) => void;
}

export default function FuelStations({ setCurrentPage }: FuelStationsProps) {
  const [fuelStations, setFuelStations] = useState<FuelStation[]>([]);

  useEffect(() => {
    fetch('/fuelStations.json')
      .then(res => res.json())
      .then(data => {
        setFuelStations(data.fuelStations || []);
      })
      .catch(err => {
        console.error('Error loading fuel stations:', err);
      });
  }, []);

  return (
    <div className="bg-white">
      {/* Header Section */}
      <section className="relative py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-gray-800 p-4 rounded-full mr-4">
                <Fuel size={40} className="text-red-600" />
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-blue-900 uppercase">FUEL STATIONS</h1>
            </div>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              We operate 14 strategically located fuel stations across the region, providing quality fuel products and services to retail and commercial customers.
            </p>
          </div>
        </div>
      </section>

      {/* Fuel Stations Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {fuelStations.map((station) => (
              <div
                key={station.id}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                {/* Station Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={station.image}
                    alt={station.name}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&h=600&fit=crop';
                    }}
                  />
                  <div className="absolute top-4 right-4 bg-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {station.location}
                  </div>
                </div>

                {/* Station Details */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{station.name}</h3>
                  
                  {/* Address */}
                  <div className="flex items-start mb-4">
                    <MapPin size={20} className="text-red-600 mr-3 flex-shrink-0 mt-1" />
                    <p className="text-gray-700 text-sm leading-relaxed">{station.address}</p>
                  </div>

                  {/* Phone */}
                  {station.phone && (
                    <div className="flex items-center mb-4">
                      <Phone size={20} className="text-red-600 mr-3 flex-shrink-0" />
                      <a href={`tel:${station.phone}`} className="text-gray-700 hover:text-red-600 transition-colors">
                        {station.phone}
                      </a>
                    </div>
                  )}

                  {/* Features */}
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <h4 className="text-sm font-semibold text-gray-900 mb-3 uppercase">Features:</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {station.features.map((feature, index) => (
                        <div key={index} className="flex items-center">
                          <svg className="w-4 h-4 text-yellow-400 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-xs text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-blue-50 p-8 rounded-xl">
              <div className="text-5xl font-bold text-blue-900 mb-2">14</div>
              <div className="text-xl font-semibold text-gray-700">Fuel Points</div>
            </div>
            <div className="bg-green-50 p-8 rounded-xl">
              <div className="text-5xl font-bold text-green-900 mb-2">24/7</div>
              <div className="text-xl font-semibold text-gray-700">Service Available</div>
            </div>
            <div className="bg-yellow-50 p-8 rounded-xl">
              <div className="text-5xl font-bold text-yellow-900 mb-2">100%</div>
              <div className="text-xl font-semibold text-gray-700">Quality Assured</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


import { MapPin, Phone, Clock } from 'lucide-react';

interface Showroom {
  city: string;
  address: string;
  phone: string;
  email: string;
  image?: string;
  isMain: boolean;
}

export default function Showrooms() {
  const showrooms: Showroom[] = [
    {
      city: 'Vijayawada',
      address: '#48-16-7/5A, Mahanadu Road, Vijayawada - 520008',
      phone: '+91 98485 29755',
      email: 'sahniauto@gmail.com',
      image: '/images/showrooms/vijayawada.png',
      isMain: true,
    },
    {
      city: 'Narasaraopet',
      address: 'Palnadu Road, Narasaraopet',
      phone: '+91 98485 29755',
      email: 'sahniauto@gmail.com',
      image: '/images/showrooms/NARASARAOPET.png',
      isMain: true,
    },
    {
      city: 'Guntur',
      address: 'NH 16, Guntur Main Road, Guntur District',
      phone: '+91 98485 29755',
      email: 'sahniauto@gmail.com',
      image: '/images/showrooms/guntur.png',
      isMain: true,
    },
    {
      city: 'Kaikaluru',
      address: 'Main Road, Kaikaluru',
      phone: '+91 98485 29755',
      email: 'sahniauto@gmail.com',
      isMain: false,
    },
    {
      city: 'Nuziveedu',
      address: 'Eluru Road, Nuziveedu',
      phone: '+91 98485 29755',
      email: 'sahniauto@gmail.com',
      isMain: false,
    },
    {
      city: 'Nandiagama',
      address: 'Krishna District, Nandiagama',
      phone: '+91 98485 29755',
      email: 'sahniauto@gmail.com',
      isMain: false,
    },
    {
      city: 'Piduguralla',
      address: 'Guntur District, Piduguralla',
      phone: '+91 98485 29755',
      email: 'sahniauto@gmail.com',
      isMain: false,
    },
  ];

  const mainShowrooms = showrooms.filter(s => s.isMain);
  const branchShowrooms = showrooms.filter(s => !s.isMain);

  return (
    <div className="bg-white pattern-diamond">
      {/* Header Section */}
      <section className="relative min-h-[450px] sm:min-h-[500px] md:min-h-[600px] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://d3bslevwxw022c.cloudfront.net/buytrucknbus-tatamotors-com/cv/cv_online/Blog/2023527663/8146.webp"
            alt="Sahni Group Showrooms"
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-br from-red-900/70 via-gray-900/80 to-blue-900/70"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 min-h-[450px] sm:min-h-[500px] md:min-h-[600px] flex items-center justify-center py-12 sm:py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="mb-6 sm:mb-8">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white uppercase tracking-tight mb-4 sm:mb-6 drop-shadow-2xl">
                OUR SHOWROOMS
              </h1>
              <div className="w-24 sm:w-32 h-1.5 sm:h-2 bg-red-600 mx-auto mb-4 sm:mb-6"></div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl px-6 sm:px-8 md:px-12 py-6 sm:py-8 md:py-10 mb-6 sm:mb-8 inline-block shadow-2xl">
              <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold text-white mb-3 sm:mb-4">
                Tata Motors SCV Dealerships
              </p>
              <p className="text-base sm:text-lg md:text-xl text-gray-200 font-medium">
                Across Andhra Pradesh
              </p>
            </div>
            <p className="text-sm sm:text-base md:text-lg text-gray-300 max-w-3xl mx-auto leading-relaxed">
              Visit our strategically located showrooms for sales, service, and genuine spare parts
            </p>
          </div>
        </div>
      </section>

      {/* Main Showrooms */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <div className="bg-white p-2 rounded-lg mr-4 shadow-md border-2 border-gray-200">
                <img
                  src="/images/konda.png"
                  alt="Tata Motors Logo"
                  className="h-12 w-auto object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                  }}
                />
              </div>
              <h2 className="text-4xl font-bold text-gray-900">Tata Motors Showrooms</h2>
            </div>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              Our strategically located showrooms provide complete sales, service, and spare parts support for Tata Motors Small Commercial Vehicles across key cities in Andhra Pradesh.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {mainShowrooms.map((showroom, index) => (
              <div
                key={index}
                className="bg-white rounded-lg shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border-2 border-gray-100"
              >
                <div className="h-64 bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute top-4 left-4 bg-red-600 px-4 py-2 rounded-lg z-10">
                    <span className="text-white font-bold text-sm uppercase">{showroom.city}</span>
                  </div>
                  {showroom.image ? (
                    <img
                      src={showroom.image}
                      alt={showroom.city}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=400&h=300&fit=crop';
                      }}
                    />
                  ) : (
                    <img
                      src="https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=400&h=300&fit=crop"
                      alt={showroom.city}
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-blue-900/10"></div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 flex items-center">
                    <MapPin className="text-red-600 mr-2" size={24} />
                    {showroom.city}
                  </h3>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-start">
                      <MapPin size={20} className="text-gray-500 mr-3 mt-1 flex-shrink-0" />
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(showroom.address)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-700 text-sm hover:text-red-600 transition-colors"
                      >
                        {showroom.address}
                      </a>
                    </div>

                    <div className="flex items-center">
                      <Phone size={20} className="text-gray-500 mr-3 flex-shrink-0" />
                    <a
                      href={`tel:${showroom.phone.replace(/\s/g, '')}`}
                      className="text-red-600 hover:underline font-semibold"
                    >
                        {showroom.phone}
                      </a>
                    </div>

                    <div className="flex items-center">
                      <Clock size={20} className="text-gray-500 mr-3 flex-shrink-0" />
                      <p className="text-gray-700 text-sm">Mon - Sat: 9:00 AM - 7:00 PM</p>
                    </div>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg">
                    <h4 className="font-semibold text-blue-900 mb-2">Services Available:</h4>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-gray-800 text-white px-3 py-1 rounded-full text-xs font-medium">
                        Sales
                      </span>
                      <span className="bg-gray-800 text-white px-3 py-1 rounded-full text-xs font-medium">
                        Service
                      </span>
                      <span className="bg-gray-800 text-white px-3 py-1 rounded-full text-xs font-medium">
                        Spare Parts
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Branches Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white p-8 rounded-xl shadow-xl border-2 border-red-600">
            <h3 className="text-2xl font-bold text-red-600 mb-6 flex items-center">
              <MapPin className="mr-3" size={28} />
              BRANCHES
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {branchShowrooms.map((showroom, index) => (
                <div key={index} className="flex items-center bg-gray-50 p-4 rounded-lg hover:shadow-lg transition-shadow">
                  <svg className="w-5 h-5 text-purple-900 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                  <div>
                    <p className="font-bold text-blue-900">{showroom.city}</p>
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(showroom.address)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-gray-600 hover:text-red-600 transition-colors"
                    >
                      {showroom.address}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Visit Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Visit Our Showrooms?</h2>
              <div className="w-24 h-1 bg-red-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-xl text-center border-2 border-blue-100">
              <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin size={32} className="text-red-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Strategic Locations</h3>
              <p className="text-gray-700">
                Conveniently located across major cities for easy access and quick service
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-xl text-center border-2 border-blue-100">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone size={32} className="text-blue-900" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Expert Team</h3>
              <p className="text-gray-700">
                Knowledgeable staff to help you choose the right vehicle and provide after-sales support
              </p>
            </div>

            <div className="bg-white p-8 rounded-lg shadow-xl text-center border-2 border-blue-100">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock size={32} className="text-blue-900" />
              </div>
              <h3 className="text-xl font-bold text-blue-900 mb-3">Extended Hours</h3>
              <p className="text-gray-700">
                Flexible timings to accommodate your busy schedule with weekend availability
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gray-800 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Visit Us Today</h2>
          <p className="text-xl mb-8">
            Experience the Sahni Group difference at any of our locations. Our team is ready to assist you with sales, service, and genuine spare parts.
          </p>
          <a
            href="tel:+919848529755"
            className="inline-block bg-red-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-700 transition-colors"
          >
            Call Us: +91 98485 29755
          </a>
        </div>
      </section>
    </div>
  );
}

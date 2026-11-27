import { Fuel, Droplet, Package, Building2, Car } from 'lucide-react';

interface VerticalsProps {
  setCurrentPage?: (page: string) => void;
}

export default function Verticals({ setCurrentPage }: VerticalsProps) {
  const verticals = [
    {
      id: 'fuel',
      icon: Fuel,
      title: 'Fuel Stations',
      description: 'We operate 14 strategically located fuel stations across the region, providing quality fuel products and services to retail and commercial customers.',
      features: [
        '14 Fuel Points',
        'CNG & EV Charging',
        'Separate Washrooms',
        'Drinking Water',
        'Free Air/Nitrogen',
        'Dhabha Facility',
      ],
      image: '/images/sahni verticals/fuel.png',
    },
    {
      id: 'lubricants',
      icon: Droplet,
      title: 'Lubricants Distribution',
      description: 'As authorized distributors for leading lubricant brands, we supply high-quality engine oils and lubricants to both retail and industrial markets.',
      retailBrands: [
        { name: 'HP Lubricants', image: '/images/sahni verticals/lubricant_brands/hp.jpg' },
        { name: 'Mahindra', image: '/images/sahni verticals/lubricant_brands/Mahindra1.png' },
        { name: 'Jio-bp', image: '/images/sahni verticals/lubricant_brands/Jio-bp_logo.svg' },
        { name: 'SUPERLINE', image: '/images/sahni verticals/lubricant_brands/superline.png' },
        { name: 'Reliance Lubricants', image: '/images/sahni verticals/lubricant_brands/reliance lubricants.avif' },
      ],
      industrialBrands: [
        { name: 'HP Lubricants', image: '/images/sahni verticals/lubricant_brands/HP-indus-Lubricants.png' },
        { name: 'Balmerol Lubricants', image: '/images/sahni verticals/lubricant_brands/balmerol industrial.png' },
      ],
      image: '/images/prdcts_hero.jpg',
    },
    {
      id: 'aftermarket',
      icon: Package,
      title: 'Auto Components',
      description: 'We are proud partners of world-renowned automotive component manufacturers, supplying genuine parts and accessories to the aftermarket.',
      brands: [
        { name: 'DANA SPICER', image: '/images/sahni verticals/DANA SPICER.webp' },
        { name: 'SRMT', image: '/images/sahni verticals/srmt-road-transport-anantapur-ho-anantapur-transporters-zvt2qmx.webp' },
        { name: 'SBP (SRI BHAVANI CASTINGS PVT LTD)', image: '/images/sahni verticals/SRI-BHAVANI-CASTINGS-LTD-2.jpg' },
        { name: 'GAJRA GEARS', image: '/images/sahni verticals/images.jpg' },
        { name: 'EMBROSS', image: '/images/sahni verticals/1631321137936.jpg' },
        { name: 'ZF WABCO', image: '/images/sahni verticals/f3e5b04c-bcb1-459a-8c47-9535ae88f974.avif'},
        { name: 'AMREP', image: '/images/sahni verticals/unnamed.png' },
        { name: 'VOLUME', image: '/images/sahni verticals/1631321137936.jpg' },
        { name: 'RSB', image: '/images/sahni verticals/logo-3.png' },
      ],
      image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&h=600&fit=crop',
    },
    {
      id: 'institutional',
      icon: Building2,
      title: 'Institutional & Government Sales',
      description: 'Sole distributors for Andhra Pradesh and Telangana for Tata Motors CV Spare Parts (Institutional). We serve major government and institutional clients with customized solutions.',
      clients: [
        { name: 'APSRTC', fullName: 'Andhra Pradesh State Road Transport Corporation' },
        { name: 'TGSRTC', fullName: 'Telangana State Road Transport Corporation' },
        { name: 'SHAR (ISRO)', fullName: 'Satish Dhawan Space Centre, ISRO' },
        { name: 'POSTAL DPT', fullName: 'Postal Department' },
        { name: 'SCCL', fullName: 'Singareni Collieries Company Limited' },
        { name: 'OTHER PSU\'s', fullName: 'Other Public Sector Undertakings' },
      ],
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop',
    },
    {
      id: 'dealerships',
      icon: Car,
      title: 'Vehicle Dealerships',
      description: 'Operating multiple Tata Motors Small Commercial Vehicle dealerships across Andhra Pradesh, we provide sales, service, and genuine parts.',
      locations: [
        { name: 'Vijayawada', isMain: true },
        { name: 'Narasaraopet', isMain: true },
        { name: 'Guntur', isMain: true },
        { name: 'Kaikaluru', isMain: false },
        { name: 'Nuziveedu', isMain: false },
        { name: 'Nandiagama', isMain: false },
        { name: 'Piduguralla', isMain: false },
      ],
      features: [
        'Complete after-sales service',
        'Genuine spare parts availability',
        'Finance and insurance assistance',
        'Expert technical support',
      ],
      image: 'https://images.unsplash.com/photo-1617531653332-bd46c24f2068?w=800&h=600&fit=crop',
    },
  ];

  return (
    <div className="bg-white pattern-diamond">
      {/* Header Section */}
      <section className="relative min-h-[400px] sm:min-h-[500px] bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6 md:gap-8 items-center min-h-[400px] sm:min-h-[500px]">
            {/* Left Side - Image */}
            <div className="relative w-full flex items-center justify-center">
              <img
                src="/images/sahni verticals/Screenshot 2025-11-04 122244.png"
                alt="Business Verticals"
                className="w-full h-auto max-h-[400px] sm:max-h-[500px] md:max-h-[600px] object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1920&h=1080&fit=crop';
                }}
              />
            </div>
            
            {/* Right Side - Content */}
            <div className="flex flex-col justify-center space-y-4 sm:space-y-5 md:space-y-6 py-4 sm:py-6 md:py-8 lg:py-0">
              <div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 uppercase mb-2 sm:mb-3 md:mb-4">OUR VERTICALS</h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl font-semibold text-gray-700">SAHNI GROUP IS INVOLVED IN 5 MAJOR VERTICALS</p>
              </div>
              <div className="pt-2 sm:pt-3 md:pt-4">
                <button className="bg-red-600 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-lg font-bold text-base sm:text-lg hover:bg-red-700 transition-colors w-full sm:w-auto">
                  Get Started
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fuel Stations */}
      <section id="fuel" className="py-8 sm:py-12 md:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-12 items-center">
            <div>
              <div className="flex items-center mb-4 sm:mb-5 md:mb-6">
              <div className="bg-gray-800 p-2 sm:p-3 md:p-4 rounded-full mr-3 sm:mr-4">
                <Fuel size={24} className="sm:w-8 sm:h-8 md:w-10 md:h-10 text-red-600" />
              </div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-900">Fuel Stations</h2>
              </div>
              <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-4 sm:mb-5 md:mb-6 leading-relaxed">
                {verticals.find(v => v.id === 'fuel')?.description}
              </p>
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-5 md:mb-6">
                {verticals.find(v => v.id === 'fuel')?.features?.map((feature, index) => (
                  <div key={index} className="flex items-center bg-blue-50 p-4 rounded-lg">
                    <svg className="w-6 h-6 text-yellow-400 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-gray-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => {
                  if (setCurrentPage) {
                    setCurrentPage('fuel-stations');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl flex items-center group"
              >
                View All Fuel Stations
                <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            <div className="w-full h-full flex items-center justify-center">
              <img
                src={verticals.find(v => v.id === 'fuel')?.image}
                alt="Fuel Station"
                className="w-full h-auto object-contain"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&h=600&fit=crop';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Lubricants Distribution */}
      <section id="lubricants" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
                  <div className="bg-yellow-400 px-8 py-4 rounded-lg mb-6 inline-block">
              <h2 className="text-3xl font-bold text-gray-900 uppercase">LUBRICANTS</h2>
            </div>
            <div className="flex items-center justify-center mb-6">
              <div className="bg-blue-900 p-4 rounded-full mr-4">
                <Droplet size={40} className="text-yellow-400" />
              </div>
              <h2 className="text-4xl font-bold text-blue-900">Lubricants Distribution</h2>
            </div>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              {verticals.find(v => v.id === 'lubricants')?.description}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
            {/* Retail Market */}
            <div className="bg-white p-8 rounded-xl shadow-xl">
              <h3 className="text-2xl font-bold text-blue-900 mb-2">RETAIL MARKET</h3>
              <p className="text-blue-900 mb-6">Brands We Deal</p>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {verticals.find(v => v.id === 'lubricants')?.retailBrands?.map((brand, index) => (
                  <div key={index} className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                    <div className="h-32 md:h-40 bg-white rounded-lg mb-4 flex items-center justify-center p-4">
                      {brand.image ? (
                        <img
                          src={brand.image}
                          alt={brand.name}
                          className="max-h-full max-w-full object-contain"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            const parent = target.parentElement;
                            if (parent) {
                              parent.innerHTML = `<span class="text-base font-bold text-blue-900">${brand.name}</span>`;
                            }
                          }}
                        />
                      ) : (
                        <span className="text-base font-bold text-blue-900">{brand.name}</span>
                      )}
                    </div>
                    <p className="text-base font-semibold text-blue-900">{brand.name}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Industrial Market */}
            <div className="bg-white p-8 rounded-xl shadow-xl">
              <h3 className="text-2xl font-bold text-blue-900 mb-2">INDUSTRIAL MARKET</h3>
              <p className="text-blue-900 mb-6">Brands We Deal</p>
              <div className="grid grid-cols-2 gap-6">
                {verticals.find(v => v.id === 'lubricants')?.industrialBrands?.map((brand, index) => (
                  <div key={index} className="bg-gray-50 p-6 rounded-lg text-center hover:shadow-lg transition-shadow">
                    <div className="h-32 md:h-40 bg-white rounded-lg mb-4 flex items-center justify-center p-4">
                      {brand.image ? (
                        <img
                          src={brand.image}
                          alt={brand.name}
                          className="max-h-full max-w-full object-contain"
                          onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                            const parent = target.parentElement;
                            if (parent) {
                              parent.innerHTML = `<span class="text-base font-bold text-blue-900">${brand.name}</span>`;
                            }
                          }}
                        />
                      ) : (
                        <span className="text-base font-bold text-blue-900">{brand.name}</span>
                      )}
                    </div>
                    <p className="text-base font-semibold text-blue-900">{brand.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Auto Components */}
      <section id="aftermarket" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="bg-yellow-400 px-8 py-4 rounded-lg mb-6 inline-block">
              <h2 className="text-2xl font-bold text-gray-900 uppercase whitespace-nowrap">AUTO COMPONENTS</h2>
            </div>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              {verticals.find(v => v.id === 'aftermarket')?.description}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-5 lg:gap-6">
            {verticals.find(v => v.id === 'aftermarket')?.brands?.map((brand, index) => (
              <div key={index} className="bg-white rounded-lg shadow-xl p-3 sm:p-4 md:p-5 lg:p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-gray-100">
                <div className="h-32 sm:h-36 md:h-40 bg-gray-50 rounded-lg mb-3 sm:mb-4 flex items-center justify-center p-2 sm:p-3 md:p-4 overflow-hidden">
                  {brand.image ? (
                    <img
                      src={brand.image}
                      alt={brand.name}
                      className="max-h-full max-w-full object-contain"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                        const parent = target.parentElement;
                        if (parent) {
                          const fallback = document.createElement('div');
                          fallback.className = 'text-lg font-bold text-blue-900 text-center';
                          fallback.textContent = brand.name;
                          parent.appendChild(fallback);
                        }
                      }}
                    />
                  ) : (
                    <span className="text-lg font-bold text-blue-900 text-center">{brand.name}</span>
                  )}
                </div>
                <p className="text-center font-semibold text-blue-900 text-sm leading-tight">{brand.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Institutional Sales */}
      <section id="institutional" className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="bg-yellow-400 px-8 py-4 rounded-lg mb-6 inline-block">
              <h2 className="text-2xl font-bold text-gray-900 uppercase">INSTITUTIONAL SALES</h2>
            </div>
            <p className="text-xl font-semibold text-gray-900 mb-4">
              Sole distributors for Andhra & Telangana for Tata Motors CV Spare Parts (Institutional)
            </p>
            <p className="text-lg text-gray-700 max-w-3xl mx-auto">
              {verticals.find(v => v.id === 'institutional')?.description}
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            {verticals.find(v => v.id === 'institutional')?.clients?.map((client, index) => (
              <div key={index} className="bg-blue-900 text-white p-6 rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-dashed border-white">
                <h3 className="text-xl font-bold mb-2 text-center">{client.name}</h3>
                <p className="text-sm text-center text-gray-300">{client.fullName}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicle Dealerships */}
      <section id="dealerships" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center mb-6">
              <div className="bg-gray-800 p-4 rounded-full mr-4">
                <Car size={40} className="text-red-600" />
              </div>
              <h2 className="text-4xl font-bold text-gray-900">Vehicle Dealerships</h2>
              </div>
              <p className="text-lg text-gray-700 mb-6 leading-relaxed">
                {verticals.find(v => v.id === 'dealerships')?.description}
              </p>
              
              <div className="mb-6">
                <h3 className="text-xl font-bold text-blue-900 mb-4">Main Showrooms:</h3>
                <div className="grid grid-cols-1 gap-3 mb-6">
                  {verticals.find(v => v.id === 'dealerships')?.locations?.filter((loc: any) => loc.isMain).map((location: any, index: number) => (
                    <div key={index} className="flex items-center bg-blue-50 p-3 rounded-lg">
                      <svg className="w-5 h-5 text-yellow-400 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700 text-sm font-semibold">{location.name}</span>
                    </div>
                  ))}
                </div>
                <h3 className="text-xl font-bold text-blue-900 mb-4">Branches:</h3>
                <div className="grid grid-cols-2 gap-3">
                  {verticals.find(v => v.id === 'dealerships')?.locations?.filter((loc: any) => !loc.isMain).map((location: any, index: number) => (
                    <div key={index} className="flex items-center bg-gray-50 p-3 rounded-lg">
                      <svg className="w-5 h-5 text-purple-600 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                      <span className="text-gray-700 text-sm">{location.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-blue-900 mb-4">Services:</h3>
                <div className="space-y-2">
                  {verticals.find(v => v.id === 'dealerships')?.features?.map((feature, index) => (
                    <div key={index} className="flex items-center">
                      <svg className="w-6 h-6 text-yellow-400 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="bg-blue-100 rounded-xl border-2 border-blue-200 shadow-xl overflow-hidden">
              <div className="w-full bg-black flex flex-col items-center justify-center p-0 m-0">
                <img
                  src="/images/konda.png"
                  alt="Tata Motors Logo"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = verticals.find(v => v.id === 'dealerships')?.image || '';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

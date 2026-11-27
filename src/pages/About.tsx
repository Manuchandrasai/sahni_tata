import { Target, Eye, Award, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-white pattern-diamond">
      {/* Header Section */}
      <section className="relative h-[500px] bg-gray-900 text-white overflow-hidden">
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
          <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/80"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="bg-red-600 px-8 py-4 rounded-lg mb-6 inline-block shadow-xl">
              <span className="text-2xl md:text-3xl font-bold text-white uppercase tracking-wide">About Us</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 text-white">Our Story</h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">60+ Years of Excellence and Innovation</p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="w-24 h-1 bg-red-600 mb-6"></div>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                Founded in 1965 at Vijayawada by Late Harvinder Singh Sahni, Sahni Group has grown into a diversified business with interests in fuel retail, lubricants distribution, aftermarket sales, institutional supplies, and vehicle dealerships.
              </p>
              <p className="text-lg text-gray-700 mb-4 leading-relaxed">
                With operations across Andhra Pradesh and Telangana, the group employs 250+ people and partners with leading global brands.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Over six decades, Sahni Group has evolved from a single venture into a diversified conglomerate spanning critical sectors of the automotive and energy industries, serving both retail customers and major institutional clients with equal dedication.
              </p>
            </div>

            <div className="relative">
              <img
                src="/images/aboutus.png"
                alt="Sahni Group - Our Story"
                className="w-full h-auto rounded-2xl shadow-xl object-contain"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-gray-900/90 to-transparent p-4 rounded-b-2xl">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-lg text-center border border-white/30">
                    <div className="text-2xl font-bold mb-1">60+</div>
                    <div className="text-xs text-gray-200">Years Experience</div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm text-white p-3 rounded-lg text-center border border-white/30">
                    <div className="text-2xl font-bold mb-1">250+</div>
                    <div className="text-xs text-gray-200">Skilled Professionals</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">OUR COMPANY'S</h2>
              <div className="w-24 h-1 bg-red-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Vision */}
            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
              <div className="bg-gray-800 text-white px-6 py-4 flex items-center">
                <Eye size={32} className="mr-3" />
                <h3 className="text-2xl font-bold">VISION</h3>
              </div>
              <div className="p-8">
                <p className="text-lg text-gray-700 text-center leading-relaxed">
                  To be a trusted leader in automotive and energy solutions, delivering value through innovation, integrity, and customer-focused service excellence.
                </p>
              </div>
            </div>

            {/* Mission */}
            <div className="bg-white rounded-lg shadow-xl overflow-hidden">
              <div className="bg-gray-800 text-white px-6 py-4 flex items-center">
                <Target size={32} className="mr-3" />
                <h3 className="text-2xl font-bold">MISSION</h3>
              </div>
              <div className="p-8">
                <p className="text-lg text-gray-700 text-center leading-relaxed">
                  Empowering growth with reliable products, strong partnerships, and sustainable practices while creating opportunities and contributing to communities we serve.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Values</h2>
              <div className="w-24 h-1 bg-red-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="flex justify-center mb-4">
                <div className="bg-gray-100 p-4 rounded-full">
                  <Award size={40} className="text-red-600" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Integrity</h3>
              <p className="text-gray-700">
                We conduct business with the highest ethical standards, building trust with every interaction.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="flex justify-center mb-4">
                <div className="bg-gray-100 p-4 rounded-full">
                  <Users size={40} className="text-red-600" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">People First</h3>
              <p className="text-gray-700">
                Our employees, customers, and communities are at the heart of everything we do.
              </p>
            </div>

            <div className="text-center p-6">
              <div className="flex justify-center mb-4">
                <div className="bg-gray-100 p-4 rounded-full">
                  <Target size={40} className="text-red-600" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Excellence</h3>
              <p className="text-gray-700">
                We strive for excellence in every aspect of our business, continuously improving and innovating.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="py-16 bg-gray-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-6">Leadership</h2>
            <div className="w-24 h-1 bg-red-600 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Gurjeet Singh Sahni */}
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg">
              <div className="text-center mb-6">
                <div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden border-4 border-yellow-400 shadow-xl">
                  <img
                    src="/images/gurjeeth.png"
                    alt="Gurjeet Singh Sahni"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2 text-center">Gurjeet Singh Sahni</h3>
              <p className="text-xl mb-4 text-center text-gray-300">Current Director</p>
              <div className="space-y-2 mb-4">
                <p className="text-gray-300">• Director</p>
                <p className="text-gray-300">• Executive Member - Andhra Chamber of Commerce</p>
                <p className="text-gray-300">• General Secretary - NSM Old Students Association</p>
                <p className="text-gray-300">• Core Committee Member - Society for Vibrant Vijayawada</p>
                <p className="text-gray-300">• Executive Member - Andhra Motor Merchants Association (AMMA)</p>
                <p className="text-gray-300">• Past President - BNI Alpha with All time Record of 100 Crore Business</p>
                <p className="text-gray-300">• Community Service Rotarian - Mid-Town</p>
              </div>
              <p className="text-lg leading-relaxed text-center">
                Leading Sahni Group into a new era while honoring the vision of founder Late Harvinder Singh Sahni. Under his leadership, the group continues to expand its presence across multiple sectors, creating opportunities and building lasting value for the community.
              </p>
              <div className="mt-6 bg-white/20 p-4 rounded-lg text-center">
                <a href="tel:+919848529755" className="text-white font-bold text-lg flex items-center justify-center">
                  <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +91 98485 29755
                </a>
              </div>
            </div>

            {/* Late Harvinder Singh Sahni */}
            <div className="bg-white/10 backdrop-blur-sm p-8 rounded-lg">
              <div className="text-center mb-6">
                <div className="relative w-48 h-48 mx-auto mb-4 rounded-full overflow-hidden border-4 border-yellow-400 shadow-xl">
                  <img
                    src="/images/founder.png"
                    alt="Late Harvinder Singh Sahni"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2 text-center">Late Harvinder Singh Sahni</h3>
              <p className="text-xl mb-4 text-center text-gray-300">Founder (1965)</p>
                <div className="bg-yellow-400 px-6 py-3 rounded-lg mb-6 text-center">
                <span className="text-gray-900 font-bold uppercase">FOUNDER LATE HARVINDER SINGH SAHNI</span>
              </div>
              <p className="text-lg leading-relaxed text-center mb-4">
                A visionary entrepreneur who established Sahni Group in 1965 with a clear mission: Building Businesses, Creating Employment.
              </p>
              <p className="text-lg leading-relaxed text-center">
                His legacy of integrity, hard work, and community service continues to inspire our organization today. Starting from Vijayawada, his vision was clear: to build businesses that not only thrive but also create meaningful employment opportunities for the community.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

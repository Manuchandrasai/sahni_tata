import { Phone, Mail, MapPin, Facebook, Instagram, Youtube } from 'lucide-react';

interface FooterProps {
  setCurrentPage: (page: string) => void;
}

export default function Footer({ setCurrentPage }: FooterProps) {
  return (
    <footer className="bg-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center mb-4 space-x-3">
              <img
                src="/images/logo.jpg"
                alt="Sahni Group Logo"
                className="h-12 w-12 md:h-16 md:w-16 object-contain rounded-lg"
                style={{ maxHeight: '64px', maxWidth: '64px' }}
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent && !parent.querySelector('.fallback-logo-footer')) {
                    const fallback = document.createElement('div');
                    fallback.className = 'fallback-logo-footer bg-red-600 text-white h-12 w-12 md:h-16 md:w-16 rounded-lg flex items-center justify-center font-black text-xl md:text-2xl';
                    fallback.textContent = 'S';
                    parent.appendChild(fallback);
                  }
                }}
              />
              <div className="flex flex-col">
                <div className="text-xl md:text-2xl font-black text-white leading-tight brand-name">SAHNI</div>
                <div className="text-xs md:text-sm text-gray-300 font-semibold uppercase calligraphy-heading">AUTO GROUP</div>
              </div>
            </div>
            <p className="text-gray-300 mb-4 text-sm">
              Your Trusted Partner for Vehicles, Lubricants & Automotive Solutions
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:text-red-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-red-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-red-500 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 uppercase">Company</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => { setCurrentPage('home'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-gray-300 hover:text-red-500 transition-colors text-left"
                >
                  Get a Quote
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setCurrentPage('contact'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-gray-300 hover:text-red-500 transition-colors text-left"
                >
                  Contact Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setCurrentPage('about'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-gray-300 hover:text-red-500 transition-colors text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setCurrentPage('journey'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-gray-300 hover:text-red-500 transition-colors text-left"
                >
                  Our Journey
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 uppercase">Products</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => { setCurrentPage('products'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-gray-300 hover:text-red-500 transition-colors text-left"
                >
                  Lubricants
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setCurrentPage('vehicles'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-gray-300 hover:text-red-500 transition-colors text-left"
                >
                  Vehicles
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setCurrentPage('verticals'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-gray-300 hover:text-red-500 transition-colors text-left"
                >
                  Spare Parts
                </button>
              </li>
              <li>
                <button
                  onClick={() => { setCurrentPage('showrooms'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                  className="text-gray-300 hover:text-red-500 transition-colors text-left"
                >
                  Service Centers
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4 uppercase">Find Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin size={20} className="mr-2 mt-1 flex-shrink-0" />
                <a
                  href="https://www.google.com/maps/search/?api=1&query=48-16-7%2F5A+Mahanadu+Road+Vijayawada+520008"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-red-500 transition-colors"
                >
                  #48-16-7/5A, Mahanadu Road, Vijayawada - 520008
                </a>
              </li>
              <li className="flex items-start">
                <Phone size={20} className="mr-2 mt-1 flex-shrink-0" />
                <span className="text-gray-300">+91 98485 29755</span>
              </li>
              <li className="flex items-start">
                <Mail size={20} className="mr-2 mt-1 flex-shrink-0" />
                <a href="mailto:sahniauto@gmail.com" className="text-gray-300 hover:text-red-500 transition-colors">
                  sahniauto@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300 text-sm">
          <p>&copy; {new Date().getFullYear()} by Sahni Group. All rights reserved.</p>
          <p className="mt-2">Founded in 1965 by Late Harvinder Singh Sahni</p>
          <p className="mt-4">
            <button
              onClick={() => { setCurrentPage('admin-login'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
              className="text-gray-400 hover:text-red-500 transition-colors text-xs underline"
            >
              Admin Login
            </button>
          </p>
        </div>
      </div>
    </footer>
  );
}

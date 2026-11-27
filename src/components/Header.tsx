import { Menu, X, MapPin, Mail, Phone } from 'lucide-react';
import { useState } from 'react';
import { Facebook, Instagram, Youtube } from 'lucide-react';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

export default function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'verticals', label: 'OUR VERTICALS' },
    { id: 'products', label: 'OUR PRODUCTS' },
    { id: 'vehicles', label: 'OUR VEHICLES' },
    { id: 'about', label: 'ABOUT US' },
    { id: 'contact', label: 'CONTACT' },
    { id: 'showrooms', label: 'SHOWROOMS' },
  ];

  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top Bar - Dark Grey */}
      <div className="bg-gray-800 text-white py-1 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-1">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center">
                <MapPin size={14} className="mr-1" />
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=48-16-7%2F5A+Mahanadu+Road+Vijayawada+520008"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-red-500 transition-colors"
                >
                  #48-16-7/5A, Mahanadu Road, Vijayawada - 520008
                </a>
              </div>
              <div className="flex items-center">
                <Mail size={14} className="mr-1" />
                <a href="mailto:sahniauto@gmail.com" className="hover:text-red-500 transition-colors">
                  sahniauto@gmail.com
                </a>
              </div>
              <div className="flex items-center">
                <Phone size={14} className="mr-1" />
                <a href="tel:+919848529755" className="hover:text-red-500 transition-colors">
                  +91 98485 29755
                </a>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <a href="#" className="hover:text-red-500 transition-colors">
                <Instagram size={16} />
              </a>
              <a href="#" className="hover:text-red-500 transition-colors">
                <Facebook size={16} />
              </a>
              <a href="#" className="hover:text-red-500 transition-colors">
                <Youtube size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar - White */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-2">
            {/* Logo */}
            <div 
              className="flex items-center cursor-pointer space-x-2 group" 
              onClick={() => handleNavClick('home')}
            >
              <div className="relative flex-shrink-0">
                <img
                  src="/images/logo.jpg"
                  alt="Sahni Group Logo"
                  className="h-10 w-10 md:h-12 md:w-12 lg:h-14 lg:w-14 object-contain transition-transform duration-300 group-hover:scale-105 rounded-lg shadow-sm"
                  style={{ maxHeight: '56px', maxWidth: '56px' }}
                  onError={(e) => {
                    // Fallback to text logo if image fails to load
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const parent = target.parentElement;
                    if (parent && !parent.querySelector('.fallback-logo')) {
                      const fallback = document.createElement('div');
                      fallback.className = 'fallback-logo bg-red-600 text-white h-10 w-10 md:h-12 md:w-12 rounded-lg flex items-center justify-center font-black text-lg md:text-xl shadow-sm';
                      fallback.textContent = 'S';
                      parent.appendChild(fallback);
                    }
                  }}
                />
              </div>
              <div className="flex flex-col">
                <div className="text-lg md:text-xl lg:text-2xl font-black text-gray-900 leading-tight tracking-tight brand-name">SAHNI</div>
                <div className="text-[10px] md:text-xs text-gray-600 font-semibold uppercase tracking-wider calligraphy-heading">AUTO GROUP</div>
                <div className="text-[9px] text-gray-500 font-medium calligraphy-body">Since 1965</div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex space-x-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-xs font-semibold uppercase tracking-wide transition-colors ${
                    currentPage === item.id
                      ? 'text-red-600 border-b-2 border-red-600'
                      : 'text-gray-900 hover:text-red-600'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden relative z-50 p-2 rounded-lg transition-all duration-300 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-600"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle mobile menu"
            >
              <div className="relative w-6 h-6">
                <span
                  className={`absolute top-1/2 left-1/2 w-5 h-0.5 bg-gray-900 transform -translate-x-1/2 transition-all duration-300 ${
                    mobileMenuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1.5'
                  }`}
                />
                <span
                  className={`absolute top-1/2 left-1/2 w-5 h-0.5 bg-gray-900 transform -translate-x-1/2 transition-all duration-300 ${
                    mobileMenuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`absolute top-1/2 left-1/2 w-5 h-0.5 bg-gray-900 transform -translate-x-1/2 transition-all duration-300 ${
                    mobileMenuOpen ? '-rotate-45 translate-y-0' : 'translate-y-1.5'
                  }`}
                />
              </div>
            </button>
          </div>

          {/* Mobile Menu Overlay */}
          {mobileMenuOpen && (
            <div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden transition-opacity duration-300"
              onClick={() => setMobileMenuOpen(false)}
            />
          )}

          {/* Mobile Menu */}
          <div
            className={`lg:hidden fixed top-[73px] left-0 right-0 bg-white shadow-2xl z-50 transform transition-all duration-300 ease-in-out ${
              mobileMenuOpen
                ? 'translate-y-0 opacity-100 visible'
                : '-translate-y-full opacity-0 invisible pointer-events-none'
            }`}
          >
            <nav className="flex flex-col py-4 px-4 max-h-[calc(100vh-73px)] overflow-y-auto">
              {navItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left py-4 px-4 rounded-lg font-semibold uppercase tracking-wide transition-all duration-300 transform hover:translate-x-2 hover:bg-red-50 active:scale-95 ${
                    currentPage === item.id
                      ? 'text-red-600 bg-red-50 border-l-4 border-red-600'
                      : 'text-gray-900 hover:text-red-600'
                  } ${mobileMenuOpen ? 'animate-fadeInUp' : ''}`}
                  style={{
                    animationDelay: mobileMenuOpen ? `${index * 50}ms` : '0ms',
                    opacity: mobileMenuOpen ? 1 : 0,
                  }}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>
    </>
  );
}

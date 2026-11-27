import { useState, useEffect } from 'react';
import { 
  Package, Car, MapPin, Image as ImageIcon, Video, LogOut, Home, Settings,
  ArrowRight
} from 'lucide-react';
import AdminProducts from '../components/admin/AdminProducts';
import AdminVehicles from '../components/admin/AdminVehicles';
import AdminShowrooms from '../components/admin/AdminShowrooms';
import AdminAboutMedia from '../components/admin/AdminAboutMedia';

export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState('products');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    // Check authentication
    const authStatus = localStorage.getItem('adminAuthenticated');
    const loginTime = localStorage.getItem('adminLoginTime');
    
    if (authStatus === 'true' && loginTime) {
      // Check if session is expired (24 hours)
      const loginDate = new Date(loginTime);
      const now = new Date();
      const hoursDiff = (now.getTime() - loginDate.getTime()) / (1000 * 60 * 60);
      
      if (hoursDiff < 24) {
        setIsAuthenticated(true);
      } else {
        localStorage.removeItem('adminAuthenticated');
        localStorage.removeItem('adminLoginTime');
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    localStorage.removeItem('adminLoginTime');
    setIsAuthenticated(false);
    window.location.hash = '#admin-login';
  };

  if (!isAuthenticated) {
    return null; // Will redirect to login
  }

  const menuItems = [
    { id: 'products', label: 'Products', icon: Package },
    { id: 'vehicles', label: 'Vehicles', icon: Car },
    { id: 'showrooms', label: 'Showrooms', icon: MapPin },
    { id: 'about-media', label: 'About Us Media', icon: ImageIcon },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section - Admin Dashboard */}
      <section className="relative py-8 sm:py-12 md:py-16 lg:py-20 bg-white min-h-[400px] flex items-center">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/images/aboutus.png"
            alt="Admin Dashboard"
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
                ADMIN DASHBOARD
              </h1>
              <h2 className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl font-semibold text-gray-800 uppercase px-2">
                SAHNI GROUP MANAGEMENT PORTAL
              </h2>
            </div>
          </div>

          {/* Management Sections Display - Professional Buttons */}
          <div className="relative py-4 sm:py-6 md:py-8 lg:py-12 px-2 sm:px-4 md:px-6 lg:px-8">
            <div className="flex flex-col items-center gap-4 sm:gap-6 md:gap-8">
              {/* First Row - 2 Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 md:gap-6 lg:gap-8 xl:gap-12 w-full">
                {menuItems.slice(0, 2).map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveSection(item.id)}
                      className={`group relative flex items-center justify-center ${
                        isActive 
                          ? 'bg-red-600 hover:bg-red-700' 
                          : 'bg-gray-900 hover:bg-black'
                      } text-white px-4 py-3 sm:px-6 sm:py-4 md:px-8 md:py-5 lg:px-10 lg:py-6 xl:px-12 xl:py-7 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto min-w-max`}
                    >
                      <Icon size={20} className="text-white mr-2 sm:mr-3 md:mr-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0" />
                      <span className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold uppercase tracking-wider text-center sm:text-left whitespace-nowrap">
                        {item.label}
                      </span>
                      <ArrowRight size={16} className="ml-2 sm:ml-3 md:ml-4 text-white transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                    </button>
                  );
                })}
              </div>
              
              {/* Second Row - 2 Buttons */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-4 md:gap-6 lg:gap-8 xl:gap-12 w-full">
                {menuItems.slice(2, 4).map((item) => {
                  const Icon = item.icon;
                  const isActive = activeSection === item.id;
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveSection(item.id)}
                      className={`group relative flex items-center justify-center ${
                        isActive 
                          ? 'bg-red-600 hover:bg-red-700' 
                          : 'bg-gray-900 hover:bg-black'
                      } text-white px-4 py-3 sm:px-6 sm:py-4 md:px-8 md:py-5 lg:px-10 lg:py-6 xl:px-12 xl:py-7 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto min-w-max`}
                    >
                      <Icon size={20} className="text-white mr-2 sm:mr-3 md:mr-4 sm:w-5 sm:h-5 md:w-6 md:h-6 lg:w-7 lg:h-7 transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0" />
                      <span className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold uppercase tracking-wider text-center sm:text-left whitespace-nowrap">
                        {item.label}
                      </span>
                      <ArrowRight size={16} className="ml-2 sm:ml-3 md:ml-4 text-white transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0 sm:w-4 sm:h-4 md:w-5 md:h-5" />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Action Buttons Section */}
          <div className="relative mt-8 sm:mt-12 md:mt-16 pt-8 sm:pt-12 md:pt-16 border-t border-gray-300">
            <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center">
              <button
                onClick={() => window.location.hash = '#home'}
                className="group relative flex items-center justify-center bg-gray-900 hover:bg-black text-white px-4 py-3 sm:px-6 sm:py-4 md:px-8 md:py-5 lg:px-10 lg:py-6 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto min-w-max"
              >
                <Home size={20} className="text-white mr-2 sm:mr-3 md:mr-4 sm:w-5 sm:h-5 md:w-6 md:h-6 transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0" />
                <span className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold uppercase tracking-wider text-center sm:text-left whitespace-nowrap">
                  VIEW SITE
                </span>
                <ArrowRight size={16} className="ml-2 sm:ml-3 md:ml-4 text-white transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0 sm:w-4 sm:h-4 md:w-5 md:h-5" />
              </button>
              
              <button
                onClick={handleLogout}
                className="group relative flex items-center justify-center bg-red-600 hover:bg-red-700 text-white px-4 py-3 sm:px-6 sm:py-4 md:px-8 md:py-5 lg:px-10 lg:py-6 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full sm:w-auto min-w-max"
              >
                <LogOut size={20} className="text-white mr-2 sm:mr-3 md:mr-4 sm:w-5 sm:h-5 md:w-6 md:h-6 transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0" />
                <span className="text-xs sm:text-sm md:text-base lg:text-lg font-semibold uppercase tracking-wider text-center sm:text-left whitespace-nowrap">
                  LOGOUT
                </span>
                <ArrowRight size={16} className="ml-2 sm:ml-3 md:ml-4 text-white transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0 sm:w-4 sm:h-4 md:w-5 md:h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-8 sm:py-12 md:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 sm:mb-12 md:mb-16 text-center">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-black uppercase tracking-tight mb-2 sm:mb-3 md:mb-4">
              {menuItems.find(m => m.id === activeSection)?.label.toUpperCase() || 'MANAGEMENT'}
            </h2>
            <div className="w-16 sm:w-20 md:w-24 h-1 bg-red-600 mx-auto"></div>
          </div>

          <div className="bg-white rounded-xl shadow-xl p-6 sm:p-8 md:p-10 border border-gray-200">
            {activeSection === 'products' && <AdminProducts />}
            {activeSection === 'vehicles' && <AdminVehicles />}
            {activeSection === 'showrooms' && <AdminShowrooms />}
            {activeSection === 'about-media' && <AdminAboutMedia />}
          </div>
        </div>
      </section>
    </div>
  );
}

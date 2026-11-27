import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Verticals from './pages/Verticals';
import Journey from './pages/Journey';
import Showrooms from './pages/Showrooms';
import Contact from './pages/Contact';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Vehicles from './pages/Vehicles';
import VehicleDetail from './pages/VehicleDetail';
import FuelStations from './pages/FuelStations';
import LubricantsCompanies from './pages/LubricantsCompanies';
import CompanyProducts from './pages/CompanyProducts';
import MasseyProducts from './pages/MasseyProducts';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  // Initialize state from URL hash or default to 'home'
  const getInitialPage = () => {
    const hash = window.location.hash.slice(1); // Remove the '#'
    if (hash) {
      const [page, query] = hash.split('?');
      if (query) {
        const params = new URLSearchParams(query);
        const vehicleId = params.get('vehicleId');
        const productId = params.get('productId');
        const companyId = params.get('companyId');
        return { page, vehicleId, productId, companyId };
      }
      return { page, vehicleId: null, productId: null, companyId: null };
    }
    return { page: 'home', vehicleId: null, productId: null, companyId: null };
  };

  const initial = getInitialPage();
  const [currentPage, setCurrentPage] = useState(initial.page || 'home');
  const [selectedVehicleId, setSelectedVehicleId] = useState<number | null>(
    initial.vehicleId ? parseInt(initial.vehicleId) : null
  );
  const [selectedProductId, setSelectedProductId] = useState<number | null>(
    initial.productId ? parseInt(initial.productId) : null
  );
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(
    initial.companyId || null
  );
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);

  // Check admin authentication
  useEffect(() => {
    const authStatus = localStorage.getItem('adminAuthenticated');
    const loginTime = localStorage.getItem('adminLoginTime');
    
    if (authStatus === 'true' && loginTime) {
      const loginDate = new Date(loginTime);
      const now = new Date();
      const hoursDiff = (now.getTime() - loginDate.getTime()) / (1000 * 60 * 60);
      
      if (hoursDiff < 24) {
        setIsAdminAuthenticated(true);
      } else {
        localStorage.removeItem('adminAuthenticated');
        localStorage.removeItem('adminLoginTime');
        setIsAdminAuthenticated(false);
      }
    }
  }, []);

  // Scroll to top when page changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  // Update URL hash when page or IDs change
  useEffect(() => {
    let hash = `#${currentPage}`;
    if (currentPage === 'vehicle-detail' && selectedVehicleId) {
      hash += `?vehicleId=${selectedVehicleId}`;
    } else if (currentPage === 'product-detail' && selectedProductId) {
      hash += `?productId=${selectedProductId}`;
    } else if (currentPage === 'company-products' && selectedCompanyId) {
      hash += `?companyId=${selectedCompanyId}`;
    }
    window.location.hash = hash;
  }, [currentPage, selectedVehicleId, selectedProductId, selectedCompanyId]);

  // Listen for hash changes (back/forward browser buttons)
  useEffect(() => {
    const handleHashChange = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      const hash = window.location.hash.slice(1);
      if (hash) {
        const [page, query] = hash.split('?');
        setCurrentPage(page);
        if (query) {
          const params = new URLSearchParams(query);
          const vehicleId = params.get('vehicleId');
          const productId = params.get('productId');
          const companyId = params.get('companyId');
          setSelectedVehicleId(vehicleId ? parseInt(vehicleId) : null);
          setSelectedProductId(productId ? parseInt(productId) : null);
          setSelectedCompanyId(companyId || null);
        } else {
          setSelectedVehicleId(null);
          setSelectedProductId(null);
          setSelectedCompanyId(null);
        }
      } else {
        setCurrentPage('home');
        setSelectedVehicleId(null);
        setSelectedProductId(null);
        setSelectedCompanyId(null);
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handlePageChange = (page: string) => {
    setCurrentPage(page);
    if (page !== 'vehicle-detail') setSelectedVehicleId(null);
    if (page !== 'product-detail') setSelectedProductId(null);
    if (page !== 'company-products') setSelectedCompanyId(null);
  };

  const handleVehicleIdChange = (id: number | null) => {
    setSelectedVehicleId(id);
    if (id) {
      setCurrentPage('vehicle-detail');
    }
  };

  const handleProductIdChange = (id: number | null) => {
    setSelectedProductId(id);
    if (id) {
      setCurrentPage('product-detail');
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home setCurrentPage={handlePageChange} />;
      case 'about':
        return <About />;
      case 'verticals':
        return <Verticals setCurrentPage={handlePageChange} />;
      case 'journey':
        return <Journey />;
      case 'showrooms':
        return <Showrooms />;
      case 'contact':
        return <Contact />;
      case 'products':
        return <Products setCurrentPage={handlePageChange} setSelectedProductId={handleProductIdChange} />;
      case 'product-detail':
        return selectedProductId ? (
          <ProductDetail 
            productId={selectedProductId} 
            onBack={() => {
              // Check if we came from company-products page
              if (selectedCompanyId) {
                handlePageChange('company-products');
              } else {
                handlePageChange('products');
              }
              setSelectedProductId(null);
            }} 
          />
        ) : (
          <Products setCurrentPage={handlePageChange} setSelectedProductId={handleProductIdChange} />
        );
      case 'vehicles':
        return <Vehicles setCurrentPage={handlePageChange} setSelectedVehicleId={handleVehicleIdChange} />;
      case 'massey-products':
        return (
          <MasseyProducts 
            setCurrentPage={handlePageChange}
            setSelectedProductId={handleProductIdChange}
            onBack={() => {
              handlePageChange('vehicles');
            }}
          />
        );
      case 'vehicle-detail':
        return selectedVehicleId ? (
          <VehicleDetail 
            vehicleId={selectedVehicleId} 
            onBack={() => {
              handlePageChange('vehicles');
              setSelectedVehicleId(null);
            }} 
          />
        ) : (
          <Vehicles setCurrentPage={handlePageChange} setSelectedVehicleId={handleVehicleIdChange} />
        );
      case 'fuel-stations':
        return <FuelStations setCurrentPage={handlePageChange} />;
      case 'lubricants-companies':
        return (
          <LubricantsCompanies 
            setCurrentPage={handlePageChange} 
            setSelectedCompany={(companyId) => {
              setSelectedCompanyId(companyId);
              handlePageChange('company-products');
            }}
          />
        );
      case 'company-products':
        return selectedCompanyId ? (
          <CompanyProducts 
            companyId={selectedCompanyId}
            setCurrentPage={handlePageChange}
            setSelectedProductId={handleProductIdChange}
            onBack={() => {
              handlePageChange('lubricants-companies');
              setSelectedCompanyId(null);
            }}
          />
        ) : (
          <LubricantsCompanies 
            setCurrentPage={handlePageChange} 
            setSelectedCompany={(companyId) => {
              setSelectedCompanyId(companyId);
              handlePageChange('company-products');
            }}
          />
        );
      case 'admin-login':
        return <AdminLogin onLogin={() => {
          setIsAdminAuthenticated(true);
          handlePageChange('admin-dashboard');
        }} />;
      case 'admin-dashboard':
        return isAdminAuthenticated ? (
          <AdminDashboard />
        ) : (
          <AdminLogin onLogin={() => {
            setIsAdminAuthenticated(true);
            handlePageChange('admin-dashboard');
          }} />
        );
      default:
        return <Home setCurrentPage={handlePageChange} />;
    }
  };

  // Don't show header/footer for admin pages
  if (currentPage === 'admin-login' || currentPage === 'admin-dashboard') {
    return <>{renderPage()}</>;
  }

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header currentPage={currentPage} setCurrentPage={handlePageChange} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer setCurrentPage={handlePageChange} />
    </div>
  );
}

export default App;

import { useState, useEffect } from 'react';
import { Droplet, Filter } from 'lucide-react';

interface ProductsProps {
  setCurrentPage?: (page: string) => void;
  setSelectedProductId?: (id: number) => void;
}

interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
  description: string;
  specs: string;
  company: string;
}

export default function Products({ setCurrentPage, setSelectedProductId }: ProductsProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedCompany, setSelectedCompany] = useState('all');
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<{ id: string; label: string }[]>([]);
  const [companies, setCompanies] = useState<{ id: string; name: string; image: string }[]>([]);

  useEffect(() => {
    fetch('/products.json')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products || []);
        setCategories(data.categories || []);
        setCompanies(data.companies || []);
      })
      .catch(err => {
        console.error('Error loading products:', err);
      });
  }, []);

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    const matchesCompany = selectedCompany === 'all' || p.company === selectedCompany;
    return matchesCategory && matchesCompany;
  });

  return (
    <div className="bg-white pattern-diamond">
      {/* Hero Section - HP Lubricants Style */}
      <section className="relative w-full overflow-hidden">
        {/* Background Image */}
        <div className="relative w-full">
          <img
            src="/images/prdcts_hero.jpg"
            alt="HP Lubricants Products - India's Largest Lube Marketer"
            className="w-full h-auto object-contain"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'https://via.placeholder.com/1920x600/1e3a8a/FFFFFF?text=HP+LUBRICANTS';
            }}
          />
        </div>
      </section>

      {/* Filters Section - Combined for Desktop */}
      <section className="bg-white border-b border-gray-200 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Desktop Layout - Side by Side Filters */}
          <div className="hidden lg:block py-4">
            <div className="grid grid-cols-2 gap-6">
              {/* Company Filter */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <Filter size={24} className="text-red-600" />
                    <h2 className="text-lg font-bold text-gray-900">Filter by Company</h2>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {companies.map((company) => (
                    <button
                      key={company.id}
                      onClick={() => setSelectedCompany(company.id)}
                      className={`px-4 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 flex items-center gap-2 hover:scale-105 ${
                        selectedCompany === company.id
                          ? 'bg-red-600 text-white shadow-lg'
                          : 'bg-gray-50 text-gray-900 hover:bg-gray-100 border border-gray-200'
                      }`}
                    >
                      {company.image && (
                        <img
                          src={company.image}
                          alt={company.name}
                          className="h-5 w-auto object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).style.display = 'none';
                          }}
                        />
                      )}
                      <span>{company.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Category Filter */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <Filter size={24} className="text-gray-600" />
                    <h3 className="text-lg font-semibold text-gray-900">Filter by Category</h3>
                  </div>
                  <div className="text-sm text-gray-600 font-medium">
                    {filteredProducts.length} Product{filteredProducts.length !== 1 ? 's' : ''}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`px-4 py-2.5 rounded-lg font-medium text-sm transition-all duration-300 hover:scale-105 ${
                        selectedCategory === category.id
                          ? 'bg-gray-900 text-white shadow-md'
                          : 'bg-gray-50 text-gray-900 hover:bg-gray-100 border border-gray-200'
                      }`}
                    >
                      {category.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Layout - Stacked Filters */}
          <div className="lg:hidden">
            {/* Company Filter */}
            <div className="py-4 bg-gray-50 border-b border-gray-200">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-2">
                <div className="flex items-center space-x-2">
                  <Filter size={20} className="text-red-600" />
                  <h2 className="text-base font-bold text-gray-900">Filter by Company</h2>
                </div>
                <div className="text-sm text-gray-600">
                  {filteredProducts.length} Product{filteredProducts.length !== 1 ? 's' : ''}
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {companies.map((company) => (
                  <button
                    key={company.id}
                    onClick={() => setSelectedCompany(company.id)}
                    className={`px-3 py-2 rounded-lg font-semibold text-xs transition-all duration-300 flex items-center gap-2 ${
                      selectedCompany === company.id
                        ? 'bg-red-600 text-white shadow-lg scale-105'
                        : 'bg-white text-gray-900 hover:bg-gray-50 border-2 border-gray-200'
                    }`}
                  >
                    {company.image && (
                      <img
                        src={company.image}
                        alt={company.name}
                        className="h-4 w-auto object-contain"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                    )}
                    <span>{company.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div className="py-4 bg-gray-100">
              <div className="flex items-center space-x-2 mb-3">
                <Filter size={16} className="text-gray-600" />
                <h3 className="text-sm font-semibold text-gray-900">Filter by Category</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`px-3 py-1.5 rounded-lg font-medium text-xs transition-all duration-300 ${
                      selectedCategory === category.id
                        ? 'bg-gray-900 text-white shadow-md scale-105'
                        : 'bg-white text-gray-900 hover:bg-gray-50 border-2 border-gray-200'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Products Grid - Professional Design */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our <span className="text-red-600">Product Range</span>
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Premium quality lubricants engineered for superior performance and reliability
            </p>
          </div>

          {/* Enhanced Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 lg:gap-8">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  if (setSelectedProductId) {
                    setSelectedProductId(product.id);
                  }
                  if (setCurrentPage) {
                    setCurrentPage('product-detail');
                  }
                }}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-100 cursor-pointer relative"
              >
                {/* Product Image Container */}
                <div className="relative bg-gradient-to-br from-gray-50 via-white to-gray-50 h-64 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center p-6">
                    {product.image ? (
                      <img
                        src={product.image.split('/').map(segment => 
                          segment.includes(' ') ? encodeURIComponent(segment) : segment
                        ).join('/')}
                        alt={product.name}
                        className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
                        style={{ maxHeight: '100%', maxWidth: '100%' }}
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          const altPath = product.image.replace(/\s+/g, '%20');
                          if (target.src !== altPath) {
                            target.src = altPath;
                          } else {
                            target.src = 'https://via.placeholder.com/200x200/DC2626/FFFFFF?text=' + encodeURIComponent(product.name);
                          }
                        }}
                      />
                    ) : (
                      <Droplet size={64} className="text-red-600 opacity-50" />
                    )}
                  </div>
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 right-4">
                    <span className="bg-gradient-to-r from-red-600 to-red-700 text-white px-3 py-1.5 rounded-full text-xs font-bold uppercase shadow-xl">
                      {product.category}
                    </span>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  {/* View Details Badge - Fixed Position */}
                  <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-6 group-hover:translate-y-0 z-20">
                    <span className="bg-white text-red-600 px-5 py-2.5 rounded-full text-xs font-bold shadow-2xl border-2 border-red-600/20 whitespace-nowrap flex items-center gap-2">
                      <span>View Details</span>
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                {/* Product Info */}
                <div className="p-5 bg-white border-t border-gray-100">
                  <h3 className="text-base font-bold text-gray-900 line-clamp-2 group-hover:text-red-600 transition-colors duration-300 mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-xs text-gray-500 uppercase tracking-wide">Premium Quality</span>
                    <div className="flex items-center text-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 rounded-2xl border-2 border-red-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20 lg:py-32">
              <div className="inline-flex items-center justify-center w-24 h-24 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full mb-6">
                <Droplet size={48} className="text-gray-400" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">No Products Found</h3>
              <p className="text-base sm:text-lg text-gray-600 mb-8 max-w-md mx-auto">
                We couldn't find any products matching your current filters. Try adjusting your selection to see more options.
              </p>
              <button
                onClick={() => {
                  setSelectedCompany('all');
                  setSelectedCategory('all');
                }}
                className="px-8 py-4 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-xl font-bold hover:from-red-700 hover:to-red-800 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Enhanced Brand Section - Professional Design */}
      <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block mb-4">
              <span className="bg-red-600/20 text-red-400 px-4 py-2 rounded-full text-sm font-semibold uppercase tracking-wide border border-red-600/30">
                Trusted Partners
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
              Authorized <span className="text-red-500">Distributors</span>
            </h2>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We are proud authorized distributors of leading lubricant brands, offering the finest quality products for all your automotive and industrial needs.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-8">
            {companies.filter(c => c.id !== 'all').map((company) => (
              <div 
                key={company.id} 
                className="group bg-white/5 backdrop-blur-sm p-6 sm:p-8 rounded-2xl flex flex-col items-center justify-center min-h-[140px] sm:min-h-[160px] border border-white/10 hover:bg-white/10 hover:border-red-500/50 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-red-500/20"
              >
                {company.image && (
                  <img
                    src={company.image}
                    alt={company.name}
                    className="h-12 w-auto sm:h-16 md:h-20 object-contain mb-4 filter brightness-0 invert group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                )}
                <div className="text-xs sm:text-sm font-semibold text-gray-300 text-center group-hover:text-white transition-colors">
                  {company.name}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}


import { useState, useEffect } from 'react';
import { Droplet, ArrowLeft, Phone, Mail } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  image: string;
  description: string;
  specs: string;
  category: string;
}

interface CompanyProductsProps {
  companyId: string;
  setCurrentPage?: (page: string) => void;
  setSelectedProductId?: (id: number) => void;
  onBack: () => void;
}

export default function CompanyProducts({ companyId, setCurrentPage, setSelectedProductId, onBack }: CompanyProductsProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [products, setProducts] = useState<Product[]>([]);
  const [companyName, setCompanyName] = useState<string>('Company');

  useEffect(() => {
    fetch('/companies.json')
      .then(res => res.json())
      .then(data => {
        const companyData = data.companies[companyId];
        if (companyData) {
          setProducts(companyData.products || []);
          setCompanyName(companyData.name || 'Company');
        } else {
          setProducts([]);
          setCompanyName(data.companyNames[companyId] || 'Company');
        }
      })
      .catch(err => {
        console.error('Error loading company products:', err);
      });
  }, [companyId]);

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'automotive', label: 'Automotive' },
    { id: 'industrial', label: 'Industrial' },
    { id: 'greases', label: 'Greases' },
  ];

  const filteredProducts = selectedCategory === 'all' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="bg-gray-900 text-white py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={onBack}
            className="flex items-center text-white hover:text-red-400 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Companies
          </button>
        </div>
      </section>

      {/* Hero Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-black uppercase mb-4 tracking-tight">
            {companyName} Products
          </h1>
          <p className="text-xl text-gray-700">
            Browse our complete range of {companyName} lubricants and products
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-gray-50 sticky top-[73px] z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-gray-900 text-white shadow-lg scale-105'
                    : 'bg-white text-gray-900 hover:bg-gray-100 border-2 border-gray-200'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Group products by folder/folder name */}
          {(() => {
            // Group products by extracting folder name from image path
            const groupedProducts: { [folderName: string]: Product[] } = {};
            
            filteredProducts.forEach((product) => {
              // Extract folder name from image path
              // Pattern 1: /images/sahni_products/mahindra/file.jpg -> mahindra
              // Pattern 2: /images/sahni_products/file.jpg -> Root Products
              const imagePath = product.image;
              let folderName = 'Root Products';
              
              // Check if path contains a subfolder after sahni_products
              const folderMatch = imagePath.match(/\/sahni_products\/([^\/]+)\/[^\/]+$/);
              if (folderMatch && folderMatch[1] !== 'sahni_products') {
                folderName = folderMatch[1];
              }
              
              // Format folder name for display (capitalize first letter, replace underscores/hyphens with spaces)
              const displayFolderName = folderName
                .replace(/[-_]/g, ' ')
                .split(' ')
                .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
                .join(' ');
              
              if (!groupedProducts[displayFolderName]) {
                groupedProducts[displayFolderName] = [];
              }
              groupedProducts[displayFolderName].push(product);
            });

            // If no grouping needed (all in root or single folder), display normally
            const folderNames = Object.keys(groupedProducts);
            if (folderNames.length <= 1) {
              return (
                <>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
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
                        className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-gray-100 group cursor-pointer"
                      >
                        <div className="relative min-h-56 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
                          <div className="w-full min-h-56 flex items-center justify-center p-4">
                            <img
                              src={product.image.replace(/\s+/g, '%20')}
                              alt={product.name}
                              className="w-full h-auto max-h-[400px] object-contain mx-auto"
                              onError={(e) => {
                                const target = e.target as HTMLImageElement;
                                // Try alternative path encoding
                                const altPath = product.image.split('/').map(segment => 
                                  segment.includes(' ') ? encodeURIComponent(segment) : segment
                                ).join('/');
                                if (target.src !== altPath) {
                                  target.src = altPath;
                                } else {
                                  target.src = 'https://via.placeholder.com/200x200/DC2626/FFFFFF?text=' + encodeURIComponent(product.name);
                                }
                              }}
                            />
                          </div>
                        </div>
                        
                        <div className="p-4 text-center">
                          <h3 className="text-lg font-bold text-gray-900 line-clamp-2 mb-2">{product.name}</h3>
                          <p className="text-sm text-gray-600 line-clamp-2 mb-2">{product.description}</p>
                          <p className="text-xs text-gray-500">{product.specs}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  {filteredProducts.length === 0 && (
                    <div className="text-center py-16">
                      <Droplet size={64} className="text-gray-400 mx-auto mb-4" />
                      <p className="text-xl text-gray-600">No products found in this category.</p>
                    </div>
                  )}
                </>
              );
            }

            // Display grouped by folder
            return folderNames.map((folderName) => (
              <div key={folderName} className="mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 pb-3 border-b-2 border-gray-300">
                  {folderName}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                  {groupedProducts[folderName].map((product) => (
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
                      className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-gray-100 group cursor-pointer"
                    >
                      <div className="relative min-h-56 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
                        <div className="w-full min-h-56 flex items-center justify-center p-4">
                          <img
                            src={product.image.replace(/\s+/g, '%20')}
                            alt={product.name}
                            className="w-full h-auto max-h-[400px] object-contain mx-auto"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              // Try alternative path encoding
                              const altPath = product.image.split('/').map(segment => 
                                segment.includes(' ') ? encodeURIComponent(segment) : segment
                              ).join('/');
                              if (target.src !== altPath) {
                                target.src = altPath;
                              } else {
                                target.src = 'https://via.placeholder.com/200x200/DC2626/FFFFFF?text=' + encodeURIComponent(product.name);
                              }
                            }}
                          />
                        </div>
                      </div>
                      
                      <div className="p-4 text-center">
                        <h3 className="text-lg font-bold text-gray-900 line-clamp-2 mb-2">{product.name}</h3>
                        <p className="text-sm text-gray-600 line-clamp-2 mb-2">{product.description}</p>
                        <p className="text-xs text-gray-500">{product.specs}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ));
          })()}
        </div>
      </section>
    </div>
  );
}


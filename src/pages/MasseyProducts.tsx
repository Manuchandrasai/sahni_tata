import { useState, useEffect } from 'react';
import { ArrowLeft, Droplet } from 'lucide-react';

interface MasseyProductsProps {
  setCurrentPage?: (page: string) => void;
  setSelectedProductId?: (id: number) => void;
  onBack?: () => void;
}

interface Product {
  id: number;
  name: string;
  image: string;
  description: string;
  specs: string;
  category: string;
}

export default function MasseyProducts({ setCurrentPage, setSelectedProductId, onBack }: MasseyProductsProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [masseyProducts, setMasseyProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<{ id: string; label: string }[]>([]);

  useEffect(() => {
    fetch('/masseyProducts.json')
      .then(res => res.json())
      .then(data => {
        setMasseyProducts(data.products || []);
        setCategories(data.categories || []);
      })
      .catch(err => {
        console.error('Error loading massey products:', err);
      });
  }, []);

  const filteredProducts = selectedCategory === 'all' 
    ? masseyProducts 
    : masseyProducts.filter(p => p.category === selectedCategory);

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (setCurrentPage) {
      setCurrentPage('vehicles');
    }
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="bg-gray-900 text-white py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={handleBack}
            className="flex items-center text-white hover:text-red-400 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Vehicles
          </button>
        </div>
      </section>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-red-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <img
              src="/images/kishore.png"
              alt="Massey Ferguson"
              className="h-32 w-auto mx-auto mb-6 object-contain"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
              }}
            />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black uppercase mb-4 tracking-tight">
              Massey Ferguson Products
            </h1>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              Explore our complete range of Massey Ferguson tractors and agricultural equipment
            </p>
          </div>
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
                    ? 'bg-red-600 text-white shadow-lg scale-105'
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
                      src={product.image.split('/').map(segment => 
                        segment.includes(' ') ? encodeURIComponent(segment) : segment
                      ).join('/')}
                      alt={product.name}
                      className="w-full h-auto max-h-[400px] object-contain mx-auto"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        // Try alternative path encoding
                        const altPath = product.image.replace(/\s+/g, '%20');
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
              <p className="text-sm text-gray-500 mt-2">Please check back later for more products.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}


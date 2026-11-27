import { useState, useEffect } from 'react';
import { Droplet, X, ArrowLeft, Phone, Mail } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string;
  image?: string;
  description: string;
  specs: string;
}

interface ProductDetailProps {
  productId: number;
  onBack: () => void;
}

// Product data loaded from JSON
let productsCache: Product[] | null = null;

const loadProducts = async (): Promise<Product[]> => {
  if (productsCache) {
    return productsCache;
  }
  try {
    const response = await fetch('/products.json');
    const data = await response.json();
    productsCache = data.products || [];
    return productsCache;
  } catch (error) {
    console.error('Error loading products:', error);
    return [];
  }
};

const getProductById = async (id: number): Promise<Product | null> => {
  const products = await loadProducts();
  return products.find(p => p.id === id) || null;
};

export default function ProductDetail({ productId, onBack }: ProductDetailProps) {
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    getProductById(productId).then(setProduct);
  }, [productId]);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h2>
          <button
            onClick={onBack}
            className="bg-red-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* Header with Back Button */}
      <section className="bg-gray-900 text-white py-4 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={onBack}
            className="flex items-center text-white hover:text-red-400 transition-colors"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Products
          </button>
        </div>
      </section>

      {/* Product Detail Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="bg-gray-50 rounded-2xl p-12 flex items-center justify-center min-h-[500px] shadow-xl">
              {product.image ? (
                <img
                  src={product.image.split('/').map(segment => 
                    segment.includes(' ') ? encodeURIComponent(segment) : segment
                  ).join('/')}
                  alt={product.name}
                  className="w-full h-auto max-h-[600px] object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    // Try alternative path encoding
                    const altPath = product.image.replace(/\s+/g, '%20');
                    if (target.src !== altPath) {
                      target.src = altPath;
                    } else {
                      target.src = 'https://via.placeholder.com/400x400/DC2626/FFFFFF?text=' + encodeURIComponent(product.name);
                    }
                  }}
                />
              ) : (
                <Droplet size={150} className="text-red-600 opacity-50" />
              )}
            </div>

            {/* Product Details */}
            <div>
              <div className="mb-8">
                <span className="bg-red-600 text-white px-4 py-2 rounded-full text-sm font-bold uppercase mb-6 inline-block">
                  {product.category}
                </span>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">{product.name}</h1>
                <p className="text-xl text-gray-700 mb-8 leading-relaxed">{product.description}</p>
              </div>

              {/* Specifications */}
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-6 flex items-center">
                  <Droplet className="mr-3 text-red-600" size={32} />
                  Specifications
                </h2>
                <div className="bg-gray-50 p-6 rounded-xl border-2 border-gray-200">
                  <div className="flex items-center text-gray-700">
                    <Droplet size={24} className="text-red-600 mr-4" />
                    <span className="text-xl font-semibold">{product.specs}</span>
                  </div>
                </div>
              </div>

              {/* Features/Benefits */}
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Key Features</h3>
                <div className="space-y-3">
                  <div className="flex items-center bg-gray-50 p-4 rounded-lg">
                    <div className="bg-red-600 p-2 rounded-full mr-4">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-800 font-semibold">Premium Quality</span>
                  </div>
                  <div className="flex items-center bg-gray-50 p-4 rounded-lg">
                    <div className="bg-red-600 p-2 rounded-full mr-4">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-800 font-semibold">Industry Standard</span>
                  </div>
                  <div className="flex items-center bg-gray-50 p-4 rounded-lg">
                    <div className="bg-red-600 p-2 rounded-full mr-4">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-800 font-semibold">Trusted Brand</span>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-4">
                <button className="w-full bg-red-600 text-white py-4 px-8 rounded-lg font-bold text-lg hover:bg-red-700 transition-colors flex items-center justify-center group">
                  <Phone className="mr-2" size={20} />
                  Get Quote
                </button>
                <button className="w-full bg-gray-800 text-white py-4 px-8 rounded-lg font-bold text-lg hover:bg-gray-900 transition-colors flex items-center justify-center">
                  <Mail className="mr-2" size={20} />
                  Contact Us
                </button>
                <a
                  href="tel:+919848529755"
                  className="block w-full bg-green-600 text-white py-4 px-8 rounded-lg font-bold text-lg hover:bg-green-700 transition-colors text-center"
                >
                  Call: +91 98485 29755
                </a>
              </div>

              {/* Contact Info */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h4 className="font-bold text-gray-900 mb-4">Contact Information</h4>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <Phone size={18} className="text-red-600 mr-3" />
                    <a href="tel:+919848529755" className="text-gray-700 hover:text-red-600">
                      +91 98485 29755
                    </a>
                  </div>
                  <div className="flex items-center">
                    <Mail size={18} className="text-red-600 mr-3" />
                    <a href="mailto:sahniauto@gmail.com" className="text-gray-700 hover:text-red-600">
                      sahniauto@gmail.com
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


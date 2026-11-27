import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, Upload, Package, ArrowRight } from 'lucide-react';

interface Product {
  id: number;
  name: string;
  category: string;
  image: string;
  description: string;
  specs: string;
  company: string;
}

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    category: 'automotive',
    image: '',
    description: '',
    specs: '',
    company: 'hp',
  });

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    const saved = localStorage.getItem('adminProducts');
    if (saved) {
      setProducts(JSON.parse(saved));
    } else {
      // Load from Products.tsx default data if needed
      setProducts([]);
    }
  };

  const saveProducts = (updatedProducts: Product[]) => {
    localStorage.setItem('adminProducts', JSON.stringify(updatedProducts));
    setProducts(updatedProducts);
  };

  const handleAdd = () => {
    setIsAdding(true);
    setFormData({
      name: '',
      category: 'automotive',
      image: '',
      description: '',
      specs: '',
      company: 'hp',
    });
  };

  const handleEdit = (product: Product) => {
    setEditingId(product.id);
    setIsAdding(false);
    setFormData(product);
  };

  const handleSave = () => {
    if (!formData.name || !formData.description) {
      alert('Please fill in all required fields');
      return;
    }

    if (isAdding) {
      const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
      const newProduct: Product = {
        id: newId,
        name: formData.name!,
        category: formData.category || 'automotive',
        image: formData.image || '',
        description: formData.description!,
        specs: formData.specs || '',
        company: formData.company || 'hp',
      };
      saveProducts([...products, newProduct]);
      setIsAdding(false);
    } else if (editingId) {
      const updatedProducts = products.map(p =>
        p.id === editingId ? { ...formData, id: editingId } as Product : p
      );
      saveProducts(updatedProducts);
      setEditingId(null);
    }
    setFormData({ name: '', category: 'automotive', image: '', description: '', specs: '', company: 'hp' });
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this product?')) {
      saveProducts(products.filter(p => p.id !== id));
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ name: '', category: 'automotive', image: '', description: '', specs: '', company: 'hp' });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black uppercase tracking-tight mb-2">MANAGE PRODUCTS</h3>
          <p className="text-sm sm:text-base md:text-lg text-gray-700">Add, edit, or delete products from your catalog</p>
        </div>
        <button
          onClick={handleAdd}
          className="group relative flex items-center justify-center bg-gray-900 hover:bg-black text-white px-4 py-3 sm:px-6 sm:py-4 md:px-8 md:py-5 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
        >
          <Plus size={20} className="text-white mr-2 sm:mr-3 transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0" />
          <span className="text-xs sm:text-sm md:text-base font-semibold uppercase tracking-wider whitespace-nowrap">
            ADD PRODUCT
          </span>
          <ArrowRight size={16} className="ml-2 sm:ml-3 text-white transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0" />
        </button>
      </div>

      {(isAdding || editingId) && (
        <div className="bg-white rounded-xl shadow-xl p-6 sm:p-8 md:p-10 mb-8 border border-gray-200">
          <div className="mb-6 sm:mb-8">
            <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black uppercase tracking-tight mb-2">
              {isAdding ? 'ADD NEW PRODUCT' : 'EDIT PRODUCT'}
            </h3>
            <div className="w-16 sm:w-20 md:w-24 h-1 bg-red-600"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Name *</label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 sm:py-4 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition-all duration-300 text-sm sm:text-base bg-gray-50 focus:bg-white"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
              <select
                value={formData.category || 'automotive'}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-3 sm:py-4 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition-all duration-300 text-sm sm:text-base bg-gray-50 focus:bg-white"
              >
                <option value="automotive">Automotive</option>
                <option value="industrial">Industrial</option>
                <option value="greases">Greases</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Company</label>
              <select
                value={formData.company || 'hp'}
                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                className="w-full px-4 py-3 sm:py-4 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition-all duration-300 text-sm sm:text-base bg-gray-50 focus:bg-white"
              >
                <option value="hp">HP</option>
                <option value="mahindra">Mahindra</option>
                <option value="jiobp">Jio-bp</option>
                <option value="reliance">Reliance</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Image URL</label>
              <input
                type="text"
                value={formData.image || ''}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full px-4 py-3 sm:py-4 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition-all duration-300 text-sm sm:text-base bg-gray-50 focus:bg-white"
                placeholder="/images/sahni_products/..."
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Description *</label>
              <textarea
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-3 sm:py-4 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition-all duration-300 text-sm sm:text-base resize-none bg-gray-50 focus:bg-white"
                rows={3}
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Specs</label>
              <input
                type="text"
                value={formData.specs || ''}
                onChange={(e) => setFormData({ ...formData, specs: e.target.value })}
                className="w-full px-4 py-3 sm:py-4 border-2 border-gray-200 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20 transition-all duration-300 text-sm sm:text-base bg-gray-50 focus:bg-white"
                placeholder="API SP, 0W-20"
              />
            </div>
          </div>
          <div className="flex gap-4 mt-6">
            <button
              onClick={handleSave}
              className="group relative flex items-center justify-center bg-gray-900 hover:bg-black text-white px-4 py-3 sm:px-6 sm:py-4 md:px-8 md:py-5 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <Save size={20} className="text-white mr-2 sm:mr-3 transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0" />
              <span className="text-xs sm:text-sm md:text-base font-semibold uppercase tracking-wider whitespace-nowrap">
                SAVE
              </span>
              <ArrowRight size={16} className="ml-2 sm:ml-3 text-white transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0" />
            </button>
            <button
              onClick={handleCancel}
              className="group relative flex items-center justify-center bg-gray-600 hover:bg-gray-700 text-white px-4 py-3 sm:px-6 sm:py-4 md:px-8 md:py-5 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
            >
              <X size={20} className="text-white mr-2 sm:mr-3 transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0" />
              <span className="text-xs sm:text-sm md:text-base font-semibold uppercase tracking-wider whitespace-nowrap">
                CANCEL
              </span>
              <ArrowRight size={16} className="ml-2 sm:ml-3 text-white transition-transform duration-300 group-hover:translate-x-1 flex-shrink-0" />
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-white">
          <thead>
            <tr className="bg-gray-900 text-white">
              <th className="px-4 py-3 sm:px-6 sm:py-4 text-left font-bold uppercase tracking-tight text-sm">ID</th>
              <th className="px-4 py-3 sm:px-6 sm:py-4 text-left font-bold uppercase tracking-tight text-sm">Name</th>
              <th className="px-4 py-3 sm:px-6 sm:py-4 text-left font-bold uppercase tracking-tight text-sm">Category</th>
              <th className="px-4 py-3 sm:px-6 sm:py-4 text-left font-bold uppercase tracking-tight text-sm">Company</th>
              <th className="px-4 py-3 sm:px-6 sm:py-4 text-left font-bold uppercase tracking-tight text-sm">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 sm:py-12 text-center">
                  <div className="bg-gray-50 rounded-lg p-6 sm:p-8 border border-gray-300">
                    <Package className="mx-auto mb-4 text-gray-400" size={48} />
                    <p className="text-gray-600 font-semibold text-lg mb-2">No Products Found</p>
                    <p className="text-sm sm:text-base text-gray-700">Click "ADD PRODUCT" to create your first product</p>
                  </div>
                </td>
              </tr>
            ) : (
              products.map((product, index) => (
                <tr key={product.id} className={`hover:bg-gray-50 transition-colors ${index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}`}>
                  <td className="px-4 py-3 sm:px-6 sm:py-4 font-bold text-gray-900">{product.id}</td>
                  <td className="px-4 py-3 sm:px-6 sm:py-4 font-semibold text-gray-900">{product.name}</td>
                  <td className="px-4 py-3 sm:px-6 sm:py-4 text-gray-700">
                    <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded text-xs font-semibold uppercase">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-4 py-3 sm:px-6 sm:py-4 text-gray-700">
                    <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded text-xs font-semibold uppercase">
                      {product.company}
                    </span>
                  </td>
                  <td className="px-4 py-3 sm:px-6 sm:py-4">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(product)}
                        className="group relative flex items-center justify-center bg-gray-900 hover:bg-black text-white px-3 py-2 sm:px-4 sm:py-3 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                      >
                        <Edit size={16} className="text-white transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                      <button
                        onClick={() => handleDelete(product.id)}
                        className="group relative flex items-center justify-center bg-red-600 hover:bg-red-700 text-white px-3 py-2 sm:px-4 sm:py-3 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                      >
                        <Trash2 size={16} className="text-white transition-transform duration-300 group-hover:translate-x-1" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}


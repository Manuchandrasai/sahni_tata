import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';
import { tataVehicles, Vehicle } from '../../data/tataVehicles';

export default function AdminVehicles() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Partial<Vehicle>>({
    name: '',
    category: 'tata_ace',
    subcategory: '',
    images: [],
    description: '',
    price: '',
    features: [],
    specs: {},
  });

  useEffect(() => {
    loadVehicles();
  }, []);

  const loadVehicles = () => {
    const saved = localStorage.getItem('adminVehicles');
    if (saved) {
      setVehicles(JSON.parse(saved));
    } else {
      // Load from tataVehicles data
      setVehicles(tataVehicles);
      localStorage.setItem('adminVehicles', JSON.stringify(tataVehicles));
    }
  };

  const saveVehicles = (updatedVehicles: Vehicle[]) => {
    localStorage.setItem('adminVehicles', JSON.stringify(updatedVehicles));
    setVehicles(updatedVehicles);
  };

  const handleAdd = () => {
    setIsAdding(true);
    setFormData({
      name: '',
      category: 'tata_ace',
      subcategory: '',
      images: [],
      description: '',
      price: '',
      features: [],
      specs: {},
    });
  };

  const handleEdit = (vehicle: Vehicle) => {
    setEditingId(vehicle.id);
    setIsAdding(false);
    setFormData(vehicle);
  };

  const handleSave = () => {
    if (!formData.name || !formData.description) {
      alert('Please fill in all required fields');
      return;
    }

    if (isAdding) {
      const newId = vehicles.length > 0 ? Math.max(...vehicles.map(v => v.id)) + 1 : 1;
      const newVehicle: Vehicle = {
        id: newId,
        name: formData.name!,
        category: formData.category || 'tata_ace',
        subcategory: formData.subcategory || formData.name!,
        images: formData.images || [],
        description: formData.description!,
        price: formData.price,
        specs: formData.specs || {},
        features: formData.features || [],
        size: formData.size || 'small',
        popular: formData.popular || false,
      };
      saveVehicles([...vehicles, newVehicle]);
      setIsAdding(false);
    } else if (editingId) {
      const updatedVehicles = vehicles.map(v =>
        v.id === editingId ? { ...formData, id: editingId } as Vehicle : v
      );
      saveVehicles(updatedVehicles);
      setEditingId(null);
    }
    setFormData({ name: '', category: 'tata_ace', subcategory: '', images: [], description: '', price: '', features: [], specs: {} });
  };

  const handleDelete = (id: number) => {
    if (confirm('Are you sure you want to delete this vehicle?')) {
      saveVehicles(vehicles.filter(v => v.id !== id));
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ name: '', category: 'tata_ace', subcategory: '', images: [], description: '', price: '', features: [], specs: {} });
  };

  const addImage = () => {
    const imageUrl = prompt('Enter image URL:');
    if (imageUrl) {
      setFormData({
        ...formData,
        images: [...(formData.images || []), imageUrl],
      });
    }
  };

  const removeImage = (index: number) => {
    const newImages = formData.images?.filter((_, i) => i !== index) || [];
    setFormData({ ...formData, images: newImages });
  };

  const addFeature = () => {
    const feature = prompt('Enter feature:');
    if (feature) {
      setFormData({
        ...formData,
        features: [...(formData.features || []), feature],
      });
    }
  };

  const removeFeature = (index: number) => {
    const newFeatures = formData.features?.filter((_, i) => i !== index) || [];
    setFormData({ ...formData, features: newFeatures });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Manage Vehicles</h2>
        <button
          onClick={handleAdd}
          className="flex items-center bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
        >
          <Plus size={20} className="mr-2" />
          Add Vehicle
        </button>
      </div>

      {(isAdding || editingId) && (
        <div className="bg-gray-50 rounded-lg p-6 mb-6 border-2 border-gray-200">
          <h3 className="text-lg font-bold mb-4">{isAdding ? 'Add New Vehicle' : 'Edit Vehicle'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Name *</label>
              <input
                type="text"
                value={formData.name || ''}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
              <select
                value={formData.category || 'tata_ace'}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
              >
                <option value="tata_ace">Tata Ace</option>
                <option value="tata_intra">Tata Intra</option>
                <option value="tata_yodha">Tata Yodha</option>
                <option value="EV">EV</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Subcategory</label>
              <input
                type="text"
                value={formData.subcategory || ''}
                onChange={(e) => setFormData({ ...formData, subcategory: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Price</label>
              <input
                type="text"
                value={formData.price || ''}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                placeholder="₹8,11,000"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Description *</label>
              <textarea
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                rows={3}
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Images</label>
              <div className="space-y-2">
                {formData.images?.map((img, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={img}
                      onChange={(e) => {
                        const newImages = [...(formData.images || [])];
                        newImages[index] = e.target.value;
                        setFormData({ ...formData, images: newImages });
                      }}
                      className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                    />
                    <button
                      onClick={() => removeImage(index)}
                      className="p-2 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
                <button
                  onClick={addImage}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  <Plus size={16} className="inline mr-2" />
                  Add Image
                </button>
              </div>
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Features</label>
              <div className="space-y-2">
                {formData.features?.map((feature, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={feature}
                      onChange={(e) => {
                        const newFeatures = [...(formData.features || [])];
                        newFeatures[index] = e.target.value;
                        setFormData({ ...formData, features: newFeatures });
                      }}
                      className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                    />
                    <button
                      onClick={() => removeFeature(index)}
                      className="p-2 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ))}
                <button
                  onClick={addFeature}
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  <Plus size={16} className="inline mr-2" />
                  Add Feature
                </button>
              </div>
            </div>
          </div>
          <div className="flex gap-4 mt-4">
            <button
              onClick={handleSave}
              className="flex items-center bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
            >
              <Save size={20} className="mr-2" />
              Save
            </button>
            <button
              onClick={handleCancel}
              className="flex items-center bg-gray-600 text-white px-6 py-2 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <X size={20} className="mr-2" />
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-3 text-left">ID</th>
              <th className="border border-gray-300 px-4 py-3 text-left">Name</th>
              <th className="border border-gray-300 px-4 py-3 text-left">Category</th>
              <th className="border border-gray-300 px-4 py-3 text-left">Price</th>
              <th className="border border-gray-300 px-4 py-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.length === 0 ? (
              <tr>
                <td colSpan={5} className="border border-gray-300 px-4 py-8 text-center text-gray-500">
                  No vehicles found. Click "Add Vehicle" to create one.
                </td>
              </tr>
            ) : (
              vehicles.map((vehicle) => (
                <tr key={vehicle.id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-3">{vehicle.id}</td>
                  <td className="border border-gray-300 px-4 py-3 font-semibold">{vehicle.name}</td>
                  <td className="border border-gray-300 px-4 py-3">{vehicle.category}</td>
                  <td className="border border-gray-300 px-4 py-3">{vehicle.price || 'N/A'}</td>
                  <td className="border border-gray-300 px-4 py-3">
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEdit(vehicle)}
                        className="p-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(vehicle.id)}
                        className="p-2 bg-red-600 text-white rounded hover:bg-red-700 transition-colors"
                      >
                        <Trash2 size={16} />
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



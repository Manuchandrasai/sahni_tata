import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X } from 'lucide-react';

interface Showroom {
  city: string;
  address: string;
  phone: string;
  email: string;
  image?: string;
  isMain: boolean;
}

export default function AdminShowrooms() {
  const [showrooms, setShowrooms] = useState<Showroom[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<Showroom>({
    city: '',
    address: '',
    phone: '',
    email: '',
    image: '',
    isMain: false,
  });

  useEffect(() => {
    loadShowrooms();
  }, []);

  const loadShowrooms = () => {
    const saved = localStorage.getItem('adminShowrooms');
    if (saved) {
      setShowrooms(JSON.parse(saved));
    } else {
      // Default showrooms from Showrooms.tsx
      const defaultShowrooms: Showroom[] = [
        {
          city: 'Vijayawada',
          address: '#48-16-7/5A, Mahanadu Road, Vijayawada - 520008',
          phone: '+91 98485 29755',
          email: 'sahniauto@gmail.com',
          image: '/images/showrooms/vijayawada.png',
          isMain: true,
        },
        {
          city: 'Narasaraopet',
          address: 'Palnadu Road, Narasaraopet',
          phone: '+91 98485 29755',
          email: 'sahniauto@gmail.com',
          image: '/images/showrooms/NARASARAOPET.png',
          isMain: true,
        },
        {
          city: 'Guntur',
          address: 'NH 16, Guntur Main Road, Guntur District',
          phone: '+91 98485 29755',
          email: 'sahniauto@gmail.com',
          image: '/images/showrooms/guntur.png',
          isMain: true,
        },
      ];
      setShowrooms(defaultShowrooms);
      localStorage.setItem('adminShowrooms', JSON.stringify(defaultShowrooms));
    }
  };

  const saveShowrooms = (updatedShowrooms: Showroom[]) => {
    localStorage.setItem('adminShowrooms', JSON.stringify(updatedShowrooms));
    setShowrooms(updatedShowrooms);
  };

  const handleAdd = () => {
    setIsAdding(true);
    setFormData({
      city: '',
      address: '',
      phone: '',
      email: '',
      image: '',
      isMain: false,
    });
  };

  const handleEdit = (index: number) => {
    setEditingIndex(index);
    setIsAdding(false);
    setFormData(showrooms[index]);
  };

  const handleSave = () => {
    if (!formData.city || !formData.address || !formData.phone || !formData.email) {
      alert('Please fill in all required fields');
      return;
    }

    if (isAdding) {
      saveShowrooms([...showrooms, formData]);
      setIsAdding(false);
    } else if (editingIndex !== null) {
      const updatedShowrooms = [...showrooms];
      updatedShowrooms[editingIndex] = formData;
      saveShowrooms(updatedShowrooms);
      setEditingIndex(null);
    }
    setFormData({ city: '', address: '', phone: '', email: '', image: '', isMain: false });
  };

  const handleDelete = (index: number) => {
    if (confirm('Are you sure you want to delete this showroom?')) {
      saveShowrooms(showrooms.filter((_, i) => i !== index));
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingIndex(null);
    setFormData({ city: '', address: '', phone: '', email: '', image: '', isMain: false });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Manage Showrooms</h2>
        <button
          onClick={handleAdd}
          className="flex items-center bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
        >
          <Plus size={20} className="mr-2" />
          Add Showroom
        </button>
      </div>

      {(isAdding || editingIndex !== null) && (
        <div className="bg-gray-50 rounded-lg p-6 mb-6 border-2 border-gray-200">
          <h3 className="text-lg font-bold mb-4">{isAdding ? 'Add New Showroom' : 'Edit Showroom'}</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">City *</label>
              <input
                type="text"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Phone *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Address *</label>
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                rows={2}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email *</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Image URL</label>
              <input
                type="text"
                value={formData.image || ''}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                placeholder="/images/showrooms/..."
              />
            </div>
            <div className="md:col-span-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.isMain}
                  onChange={(e) => setFormData({ ...formData, isMain: e.target.checked })}
                  className="mr-2"
                />
                <span className="text-sm font-semibold text-gray-700">Main Showroom</span>
              </label>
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

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {showrooms.length === 0 ? (
          <div className="col-span-full text-center py-8 text-gray-500">
            No showrooms found. Click "Add Showroom" to create one.
          </div>
        ) : (
          showrooms.map((showroom, index) => (
            <div key={index} className="bg-white rounded-lg shadow-lg border border-gray-200 p-6">
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold text-gray-900">{showroom.city}</h3>
                {showroom.isMain && (
                  <span className="bg-red-600 text-white text-xs px-2 py-1 rounded">Main</span>
                )}
              </div>
              <p className="text-gray-600 mb-2">{showroom.address}</p>
              <p className="text-gray-600 mb-2">{showroom.phone}</p>
              <p className="text-gray-600 mb-4">{showroom.email}</p>
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(index)}
                  className="flex-1 flex items-center justify-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                >
                  <Edit size={16} className="mr-2" />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(index)}
                  className="flex-1 flex items-center justify-center bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
                >
                  <Trash2 size={16} className="mr-2" />
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}



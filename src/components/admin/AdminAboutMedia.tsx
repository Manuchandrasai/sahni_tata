import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Save, X, Image as ImageIcon, Video as VideoIcon } from 'lucide-react';

interface MediaItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  title?: string;
  description?: string;
}

export default function AdminAboutMedia() {
  const [mediaItems, setMediaItems] = useState<MediaItem[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState<MediaItem>({
    id: '',
    type: 'image',
    url: '',
    title: '',
    description: '',
  });

  useEffect(() => {
    loadMedia();
  }, []);

  const loadMedia = () => {
    const saved = localStorage.getItem('adminAboutMedia');
    if (saved) {
      setMediaItems(JSON.parse(saved));
    } else {
      setMediaItems([]);
    }
  };

  const saveMedia = (updatedMedia: MediaItem[]) => {
    localStorage.setItem('adminAboutMedia', JSON.stringify(updatedMedia));
    setMediaItems(updatedMedia);
  };

  const handleAdd = () => {
    setIsAdding(true);
    setFormData({
      id: '',
      type: 'image',
      url: '',
      title: '',
      description: '',
    });
  };

  const handleEdit = (item: MediaItem) => {
    setEditingId(item.id);
    setIsAdding(false);
    setFormData(item);
  };

  const handleSave = () => {
    if (!formData.url) {
      alert('Please enter a media URL');
      return;
    }

    if (isAdding) {
      const newId = Date.now().toString();
      const newItem: MediaItem = {
        id: newId,
        type: formData.type,
        url: formData.url,
        title: formData.title,
        description: formData.description,
      };
      saveMedia([...mediaItems, newItem]);
      setIsAdding(false);
    } else if (editingId) {
      const updatedMedia = mediaItems.map(item =>
        item.id === editingId ? formData : item
      );
      saveMedia(updatedMedia);
      setEditingId(null);
    }
    setFormData({ id: '', type: 'image', url: '', title: '', description: '' });
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this media item?')) {
      saveMedia(mediaItems.filter(item => item.id !== id));
    }
  };

  const handleCancel = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({ id: '', type: 'image', url: '', title: '', description: '' });
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Manage About Us Media</h2>
        <div className="flex gap-2">
          <button
            onClick={() => {
              setFormData({ ...formData, type: 'image' });
              handleAdd();
            }}
            className="flex items-center bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <ImageIcon size={20} className="mr-2" />
            Add Image
          </button>
          <button
            onClick={() => {
              setFormData({ ...formData, type: 'video' });
              handleAdd();
            }}
            className="flex items-center bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
          >
            <VideoIcon size={20} className="mr-2" />
            Add Video
          </button>
        </div>
      </div>

      {(isAdding || editingId) && (
        <div className="bg-gray-50 rounded-lg p-6 mb-6 border-2 border-gray-200">
          <h3 className="text-lg font-bold mb-4">
            {isAdding ? `Add New ${formData.type === 'image' ? 'Image' : 'Video'}` : 'Edit Media'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value as 'image' | 'video' })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
              >
                <option value="image">Image</option>
                <option value="video">Video</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
              <input
                type="text"
                value={formData.title || ''}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">URL *</label>
              <input
                type="text"
                value={formData.url}
                onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                placeholder="/images/aboutus.png or /videos/videoplayback.mp4"
                required
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
              <textarea
                value={formData.description || ''}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-red-600 focus:ring-2 focus:ring-red-600/20"
                rows={3}
              />
            </div>
            {formData.url && (
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-2">Preview</label>
                <div className="border-2 border-gray-300 rounded-lg p-4">
                  {formData.type === 'image' ? (
                    <img
                      src={formData.url}
                      alt={formData.title || 'Preview'}
                      className="max-w-full h-48 object-contain mx-auto"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.style.display = 'none';
                      }}
                    />
                  ) : (
                    <video
                      src={formData.url}
                      controls
                      className="max-w-full h-48 object-contain mx-auto"
                      onError={(e) => {
                        const target = e.target as HTMLVideoElement;
                        target.style.display = 'none';
                      }}
                    />
                  )}
                </div>
              </div>
            )}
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
        {mediaItems.length === 0 ? (
          <div className="col-span-full text-center py-8 text-gray-500">
            No media items found. Click "Add Image" or "Add Video" to create one.
          </div>
        ) : (
          mediaItems.map((item) => (
            <div key={item.id} className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
              <div className="relative h-48 bg-gray-100 flex items-center justify-center">
                {item.type === 'image' ? (
                  <img
                    src={item.url}
                    alt={item.title || 'Media'}
                    className="max-w-full max-h-full object-contain"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                ) : (
                  <video
                    src={item.url}
                    className="max-w-full max-h-full object-contain"
                    controls
                    onError={(e) => {
                      const target = e.target as HTMLVideoElement;
                      target.style.display = 'none';
                    }}
                  />
                )}
                <div className="absolute top-2 right-2">
                  {item.type === 'image' ? (
                    <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded">Image</span>
                  ) : (
                    <span className="bg-purple-600 text-white text-xs px-2 py-1 rounded">Video</span>
                  )}
                </div>
              </div>
              <div className="p-4">
                {item.title && <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>}
                {item.description && <p className="text-gray-600 text-sm mb-4">{item.description}</p>}
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(item)}
                    className="flex-1 flex items-center justify-center bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
                  >
                    <Edit size={16} className="mr-2" />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="flex-1 flex items-center justify-center bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-colors"
                  >
                    <Trash2 size={16} className="mr-2" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}


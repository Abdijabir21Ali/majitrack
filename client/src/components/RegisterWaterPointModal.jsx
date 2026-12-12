import { useState, useEffect } from 'react';
import api from '../services/api';

export default function RegisterWaterPointModal({ isOpen, onClose, onSuccess }) {
  const [form, setForm] = useState({ name: '', type: 'BOREHOLE', communityId: '', locationDescription: '' });
  const [communities, setCommunities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      api.get('/communities')
        .then(res => {
          setCommunities(res.data);
          if (res.data.length > 0) setForm(prev => ({ ...prev, communityId: res.data[0].id }));
        })
        .catch(console.error);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.post('/water-points', form);
      onSuccess();
      onClose();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register water point');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
        <h2 className="text-2xl font-bold text-navy mb-4">Register Water Point</h2>
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
            <input name="name" value={form.name} onChange={handleChange} required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none" placeholder="e.g. Kibera Borehole B" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
            <select name="type" value={form.type} onChange={handleChange} required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none">
              <option value="BOREHOLE">Borehole</option>
              <option value="WATER_KIOSK">Water Kiosk</option>
              <option value="COMMUNITY_TAP">Community Tap</option>
              <option value="PROTECTED_SPRING">Protected Spring</option>
              <option value="WATER_TANK">Water Tank</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Community</label>
            <select name="communityId" value={form.communityId} onChange={handleChange} required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none">
              {communities.map(c => (
                <option key={c.id} value={c.id}>{c.name} ({c.county})</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location Description</label>
            <input name="locationDescription" value={form.locationDescription} onChange={handleChange}
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none" placeholder="e.g. Near the primary school" />
          </div>
          
          <div className="flex gap-3 mt-6">
            <button type="button" onClick={onClose} className="flex-1 py-2 border rounded-lg text-gray-600 hover:bg-gray-50 transition">Cancel</button>
            <button type="submit" disabled={loading} className="flex-1 py-2 bg-teal text-white rounded-lg hover:bg-teal-600 transition disabled:opacity-50">
              {loading ? 'Saving...' : 'Save Water Point'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function CommunitiesPage() {
  const [communities, setCommunities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', county: '', subCounty: '' });
  const { user } = useAuth();

  const fetchCommunities = () => {
    setLoading(true);
    api.get('/communities')
      .then(res => setCommunities(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchCommunities(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/communities', form);
      setIsModalOpen(false);
      setForm({ name: '', county: '', subCounty: '' });
      fetchCommunities();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create community');
    }
  };

  if (user.role !== 'COUNTY_COORDINATOR') {
    return <div className="p-8 text-gray-500">Access Denied. Coordinators only.</div>;
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy">Manage Communities</h1>
          <p className="text-gray-500">View and register new communities in the county.</p>
        </div>
        <button onClick={() => setIsModalOpen(true)} className="bg-teal text-white px-4 py-2 rounded-lg shadow hover:bg-teal-600 transition">
          + Add Community
        </button>
      </div>

      {loading ? <p>Loading...</p> : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {communities.map(c => (
            <div key={c.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="font-bold text-lg text-navy">{c.name}</h3>
              <p className="text-sm text-gray-500 mb-4">{c.subCounty ? `${c.subCounty}, ` : ''}{c.county} County</p>
              
              <div className="flex gap-4 text-sm">
                <div className="bg-blue-50 text-blue-700 px-3 py-1 rounded font-semibold">
                  {c._count.waterPoints} Water Points
                </div>
                <div className="bg-purple-50 text-purple-700 px-3 py-1 rounded font-semibold">
                  {c._count.users} Users
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6">
            <h2 className="text-2xl font-bold text-navy mb-4">Register Community</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Community Name</label>
                <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none" placeholder="e.g. Kangemi" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">County</label>
                <input required value={form.county} onChange={e => setForm({...form, county: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none" placeholder="e.g. Nairobi" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Sub-County (Optional)</label>
                <input value={form.subCounty} onChange={e => setForm({...form, subCounty: e.target.value})}
                  className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none" placeholder="e.g. Westlands" />
              </div>
              <div className="flex gap-3 mt-6">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-2 border rounded-lg text-gray-600 hover:bg-gray-50 transition">Cancel</button>
                <button type="submit" className="flex-1 py-2 bg-teal text-white rounded-lg hover:bg-teal-600 transition">Save</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

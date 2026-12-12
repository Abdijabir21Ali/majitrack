import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import RegisterWaterPointModal from '../components/RegisterWaterPointModal';

export default function WaterPointsPage() {
  const [waterPoints, setWaterPoints] = useState([]);
  const [filteredPoints, setFilteredPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [search, setSearch] = useState('');
  const { user } = useAuth();

  const fetchWaterPoints = () => {
    setLoading(true);
    api.get('/water-points')
      .then((res) => {
        setWaterPoints(res.data);
        setFilteredPoints(res.data);
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchWaterPoints(); }, []);

  useEffect(() => {
    const filtered = waterPoints.filter(wp => 
      wp.name.toLowerCase().includes(search.toLowerCase()) || 
      wp.community.name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredPoints(filtered);
  }, [search, waterPoints]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      await api.patch(`/water-points/${id}/status`, { status: newStatus });
      fetchWaterPoints();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-navy">Water Infrastructure</h1>
        {(user.role === 'WATER_OPERATOR' || user.role === 'COUNTY_COORDINATOR') && (
          <button onClick={() => setIsModalOpen(true)} className="bg-teal text-white px-4 py-2 rounded-lg shadow hover:bg-teal-600 transition">+ Register</button>
        )}
      </div>

      <div className="mb-6">
        <input 
          type="text" 
          placeholder="Search by name or community..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none"
        />
      </div>

      {loading ? <p>Loading...</p> : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 font-semibold text-gray-600">Name</th>
                <th className="px-6 py-4 font-semibold text-gray-600">Community</th>
                <th className="px-6 py-4 font-semibold text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredPoints.map((wp) => (
                <tr key={wp.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 font-medium text-navy">{wp.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{wp.community.name}</td>
                  <td className="px-6 py-4">
                    {(user.role === 'WATER_OPERATOR' || user.role === 'COUNTY_COORDINATOR') ? (
                      <select 
                        value={wp.status} 
                        onChange={(e) => handleStatusChange(wp.id, e.target.value)}
                        className="border rounded px-2 py-1 text-sm bg-white"
                      >
                        <option value="OPERATIONAL">Operational</option>
                        <option value="UNDER_MAINTENANCE">Under Maintenance</option>
                        <option value="NON_OPERATIONAL">Non Operational</option>
                      </select>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-xs font-bold bg-gray-100">{wp.status}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredPoints.length === 0 && <p className="p-6 text-center text-gray-500">No water points found.</p>}
        </div>
      )}
      <RegisterWaterPointModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSuccess={fetchWaterPoints} />
    </div>
  );
}

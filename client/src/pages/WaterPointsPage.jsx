import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import RegisterWaterPointModal from '../components/RegisterWaterPointModal';

export default function WaterPointsPage() {
  const [waterPoints, setWaterPoints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { user } = useAuth();

  const fetchWaterPoints = () => {
    setLoading(true);
    api.get('/water-points')
      .then((res) => setWaterPoints(res.data))
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchWaterPoints();
  }, []);

  const getStatusColor = (status) => {
    if (status === 'OPERATIONAL') return 'bg-green-100 text-green-800';
    if (status === 'UNDER_MAINTENANCE') return 'bg-amber-100 text-amber-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy">Water Infrastructure</h1>
          <p className="text-gray-500">Monitor and manage community water points.</p>
        </div>
        {(user.role === 'WATER_OPERATOR' || user.role === 'COUNTY_COORDINATOR') && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-teal text-white px-4 py-2 rounded-lg shadow hover:bg-teal-600 transition"
          >
            + Register Water Point
          </button>
        )}
      </div>

      {loading ? (
        <p className="text-gray-500">Loading infrastructure data...</p>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 font-semibold text-gray-600">Name</th>
                <th className="px-6 py-4 font-semibold text-gray-600">Type</th>
                <th className="px-6 py-4 font-semibold text-gray-600">Community</th>
                <th className="px-6 py-4 font-semibold text-gray-600">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {waterPoints.map((wp) => (
                <tr key={wp.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 font-medium text-navy">{wp.name}</td>
                  <td className="px-6 py-4 text-sm text-gray-600 capitalize">{wp.type.replace('_', ' ').toLowerCase()}</td>
                  <td className="px-6 py-4 text-sm text-gray-600">{wp.community.name}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(wp.status)}`}>
                      {wp.status.replace('_', ' ')}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {waterPoints.length === 0 && <p className="p-6 text-center text-gray-500">No water points registered yet.</p>}
        </div>
      )}

      <RegisterWaterPointModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchWaterPoints} 
      />
    </div>
  );
}

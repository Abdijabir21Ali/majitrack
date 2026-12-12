import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import ReportIssueModal from '../components/ReportIssueModal';

export default function ReportsPage() {
  const [reports, setReports] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [assigningReport, setAssigningReport] = useState(null);
  const { user } = useAuth();

  const fetchReports = () => {
    setLoading(true);
    const endpoint = user.role === 'RESIDENT' ? '/reports/my-reports' : '/reports';
    api.get(endpoint)
      .then(res => setReports(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchReports();
    if (user.role === 'WATER_OPERATOR' || user.role === 'COUNTY_COORDINATOR') {
      api.get('/maintenance/technicians')
        .then(res => setTechnicians(res.data))
        .catch(console.error);
    }
  }, [user]);

  const handleAssign = async (reportId, technicianId) => {
    try {
      await api.post('/maintenance/assign', { reportId, technicianId });
      setAssigningReport(null);
      fetchReports(); // Refresh the list to show 'ASSIGNED'
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to assign technician');
    }
  };

  const getSeverityColor = (severity) => {
    if (severity === 'CRITICAL') return 'bg-red-600 text-white';
    if (severity === 'HIGH') return 'bg-orange-500 text-white';
    if (severity === 'MEDIUM') return 'bg-amber-400 text-amber-900';
    return 'bg-blue-100 text-blue-800';
  };

  const getStatusColor = (status) => {
    if (status === 'OPEN') return 'bg-gray-100 text-gray-800';
    if (status === 'ASSIGNED') return 'bg-purple-100 text-purple-800';
    if (status === 'IN_PROGRESS') return 'bg-blue-100 text-blue-800';
    if (status === 'RESOLVED') return 'bg-green-100 text-green-800';
    return 'bg-red-100 text-red-800';
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-navy">Breakdown Reports</h1>
          <p className="text-gray-500">
            {user.role === 'RESIDENT' ? 'Track the status of your submitted reports.' : 'Manage and review community water issues.'}
          </p>
        </div>
        {user.role === 'RESIDENT' && (
          <button 
            onClick={() => setIsModalOpen(true)}
            className="bg-teal text-white px-4 py-2 rounded-lg shadow hover:bg-teal-600 transition"
          >
            + Report Issue
          </button>
        )}
      </div>

      {loading ? (
        <p className="text-gray-500">Loading reports...</p>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 font-semibold text-gray-600">Issue</th>
                <th className="px-6 py-4 font-semibold text-gray-600">Water Point</th>
                <th className="px-6 py-4 font-semibold text-gray-600">Severity</th>
                <th className="px-6 py-4 font-semibold text-gray-600">Status</th>
                {(user.role === 'WATER_OPERATOR' || user.role === 'COUNTY_COORDINATOR') && (
                  <th className="px-6 py-4 font-semibold text-gray-600">Action</th>
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <p className="font-medium text-navy">{report.title}</p>
                    <p className="text-xs text-gray-500 truncate max-w-xs">{report.description}</p>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{report.waterPoint.name}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-bold ${getSeverityColor(report.severity)}`}>
                      {report.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${getStatusColor(report.status)}`}>
                      {report.status.replace('_', ' ')}
                    </span>
                  </td>
                  {(user.role === 'WATER_OPERATOR' || user.role === 'COUNTY_COORDINATOR') && (
                    <td className="px-6 py-4">
                      {report.status === 'OPEN' && (
                        assigningReport === report.id ? (
                          <div className="flex items-center gap-2">
                            <select 
                              onChange={(e) => handleAssign(report.id, e.target.value)}
                              className="border rounded px-2 py-1 text-sm"
                              defaultValue=""
                            >
                              <option value="" disabled>Select Tech</option>
                              {technicians.map(t => (
                                <option key={t.id} value={t.id}>{t.fullName}</option>
                              ))}
                            </select>
                            <button onClick={() => setAssigningReport(null)} className="text-gray-500 text-xs underline">Cancel</button>
                          </div>
                        ) : (
                          <button 
                            onClick={() => setAssigningReport(report.id)}
                            className="bg-navy text-white text-xs px-3 py-1 rounded hover:bg-gray-800 transition"
                          >
                            Assign
                          </button>
                        )
                      )}
                      {report.status !== 'OPEN' && <span className="text-xs text-gray-400">-</span>}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          {reports.length === 0 && <p className="p-6 text-center text-gray-500">No reports found.</p>}
        </div>
      )}

      <ReportIssueModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={fetchReports} 
      />
    </div>
  );
}

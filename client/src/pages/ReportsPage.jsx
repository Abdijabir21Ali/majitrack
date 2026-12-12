import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import ReportIssueModal from '../components/ReportIssueModal';

export default function ReportsPage() {
  const [reports, setReports] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [assigningReport, setAssigningReport] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const { user } = useAuth();

  const fetchReports = () => {
    setLoading(true);
    let endpoint = user.role === 'RESIDENT' ? '/reports/my-reports' : `/reports?search=${search}&status=${statusFilter}`;
    api.get(endpoint)
      .then(res => setReports(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { 
    const timer = setTimeout(fetchReports, 400); // Debounce search
    return () => clearTimeout(timer);
  }, [search, statusFilter, user]);

  useEffect(() => {
    if (user.role === 'WATER_OPERATOR' || user.role === 'COUNTY_COORDINATOR') {
      api.get('/maintenance/technicians').then(res => setTechnicians(res.data)).catch(console.error);
    }
  }, [user]);

  const handleAssign = async (reportId, technicianId) => {
    try {
      await api.post('/maintenance/assign', { reportId, technicianId });
      setAssigningReport(null);
      fetchReports();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to assign technician');
    }
  };

  const handleReject = async (reportId) => {
    if (!window.confirm("Are you sure you want to reject this report?")) return;
    try {
      await api.patch(`/reports/${reportId}/reject`);
      fetchReports();
    } catch (err) {
      alert('Failed to reject report');
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-navy">Breakdown Reports</h1>
        {user.role === 'RESIDENT' && (
          <button onClick={() => setIsModalOpen(true)} className="bg-teal text-white px-4 py-2 rounded-lg shadow hover:bg-teal-600 transition">+ Report Issue</button>
        )}
      </div>

      {user.role !== 'RESIDENT' && (
        <div className="flex gap-4 mb-6">
          <input 
            type="text" 
            placeholder="Search reports by title..." 
            value={search} 
            onChange={(e) => setSearch(e.target.value)}
            className="w-full md:w-1/3 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none"
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2 border rounded-lg bg-white">
            <option value="">All Statuses</option>
            <option value="OPEN">Open</option>
            <option value="ASSIGNED">Assigned</option>
            <option value="IN_PROGRESS">In Progress</option>
            <option value="RESOLVED">Resolved</option>
            <option value="REJECTED">Rejected</option>
          </select>
        </div>
      )}

      {loading ? <p>Loading...</p> : (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-4 font-semibold text-gray-600">Issue</th>
                <th className="px-6 py-4 font-semibold text-gray-600">Water Point</th>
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
                    <Link to={`/reports/${report.id}`} className="font-medium text-teal hover:underline">{report.title}</Link>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">{report.waterPoint.name}</td>
                  <td className="px-6 py-4">
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-800">{report.status}</span>
                  </td>
                  {(user.role === 'WATER_OPERATOR' || user.role === 'COUNTY_COORDINATOR') && (
                    <td className="px-6 py-4">
                      {report.status === 'OPEN' && (
                        assigningReport === report.id ? (
                          <div className="flex items-center gap-2">
                            <select onChange={(e) => handleAssign(report.id, e.target.value)} className="border rounded px-2 py-1 text-sm" defaultValue="">
                              <option value="" disabled>Select Tech</option>
                              {technicians.map(t => <option key={t.id} value={t.id}>{t.fullName}</option>)}
                            </select>
                            <button onClick={() => setAssigningReport(null)} className="text-gray-500 text-xs underline">Cancel</button>
                          </div>
                        ) : (
                          <div className="flex gap-2">
                            <button onClick={() => setAssigningReport(report.id)} className="bg-navy text-white text-xs px-3 py-1 rounded hover:bg-gray-800">Assign</button>
                            <button onClick={() => handleReject(report.id)} className="bg-red-100 text-red-600 text-xs px-3 py-1 rounded hover:bg-red-200">Reject</button>
                          </div>
                        )
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <ReportIssueModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSuccess={fetchReports} />
    </div>
  );
}

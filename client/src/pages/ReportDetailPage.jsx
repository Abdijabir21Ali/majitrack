import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

export default function ReportDetailPage() {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get(`/reports/${id}`)
      .then(res => setReport(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="p-8">Loading report details...</p>;
  if (!report) return <p className="p-8 text-red-500">Report not found.</p>;

  const assignment = report.assignments[0]; // Get the latest assignment

  return (
    <div className="max-w-4xl mx-auto">
      <Link to="/reports" className="text-teal hover:underline mb-6 inline-block">&larr; Back to Reports</Link>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h1 className="text-3xl font-bold text-navy mb-2">{report.title}</h1>
            <p className="text-gray-500">Reported by <span className="font-semibold text-gray-700">{report.reportedBy.fullName}</span> on {new Date(report.createdAt).toLocaleDateString()}</p>
          </div>
          <span className={`px-4 py-2 rounded-full text-sm font-bold ${
            report.status === 'RESOLVED' ? 'bg-green-100 text-green-800' : 
            report.status === 'OPEN' ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'
          }`}>
            {report.status}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500 mb-1">Water Point</p>
            <p className="font-semibold text-navy">{report.waterPoint.name}</p>
            <p className="text-sm text-gray-500">{report.waterPoint.community.name}</p>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-500 mb-1">Category & Severity</p>
            <p className="font-semibold text-navy">{report.category.replace('_', ' ')}</p>
            <p className="text-sm text-red-500 font-bold">{report.severity} PRIORITY</p>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-gray-700 mb-2">Description</h3>
          <p className="text-gray-600 bg-gray-50 p-4 rounded-lg">{report.description}</p>
        </div>
      </div>

      {/* Maintenance Timeline */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8">
        <h2 className="text-xl font-bold text-navy mb-6">Maintenance Timeline</h2>
        
        {!assignment ? (
          <p className="text-gray-500">No technician has been assigned yet.</p>
        ) : (
          <div className="relative border-l-2 border-gray-200 ml-3 space-y-8">
            {assignment.updates.length === 0 ? (
              <div className="ml-6">
                <p className="text-gray-600 font-medium">Assigned to {assignment.technician.fullName}</p>
                <p className="text-xs text-gray-400">{new Date(assignment.assignedAt).toLocaleString()}</p>
              </div>
            ) : (
              assignment.updates.map((update) => (
                <div key={update.id} className="ml-6 relative">
                  <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-teal border-4 border-white"></div>
                  <p className="font-semibold text-navy">{update.status.replace('_', ' ')}</p>
                  <p className="text-gray-600 mt-1">{update.message}</p>
                  <p className="text-xs text-gray-400 mt-2">{new Date(update.createdAt).toLocaleString()}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}

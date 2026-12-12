import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function TechnicianJobsPage() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updateMessage, setUpdateMessage] = useState('');
  const [activeJob, setActiveJob] = useState(null);
  const { user } = useAuth();

  const fetchJobs = () => {
    setLoading(true);
    api.get('/maintenance/my-jobs')
      .then(res => setJobs(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { fetchJobs(); }, []);

  const handleUpdateStatus = async (jobId, status) => {
    try {
      await api.patch(`/maintenance/${jobId}/status`, { status, message: updateMessage });
      setUpdateMessage('');
      setActiveJob(null);
      fetchJobs();
    } catch (err) {
      alert('Failed to update status');
    }
  };

  if (user.role !== 'TECHNICIAN') {
    return <div className="p-8 text-gray-500">Access Denied. Technicians only.</div>;
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-navy mb-6">My Assigned Jobs</h1>
      {loading ? <p>Loading...</p> : (
        <div className="grid gap-4">
          {jobs.map(job => (
            <div key={job.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-lg text-navy">{job.report.title}</h3>
                  <p className="text-sm text-gray-500">Location: {job.report.waterPoint.name}</p>
                </div>
                <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-bold">
                  {job.status.replace('_', ' ')}
                </span>
              </div>
              
              <p className="text-gray-700 mb-4">{job.report.description}</p>
              
              {job.status !== 'COMPLETED' && (
                <div className="flex gap-2 mt-4">
                  {activeJob === job.id ? (
                    <div className="w-full space-y-2">
                      <input 
                        type="text" 
                        placeholder="Add a note (e.g. Fixed the pump handle)" 
                        value={updateMessage}
                        onChange={(e) => setUpdateMessage(e.target.value)}
                        className="w-full px-3 py-2 border rounded"
                      />
                      <div className="flex gap-2">
                        <button onClick={() => handleUpdateStatus(job.id, 'IN_PROGRESS')} className="bg-amber-500 text-white px-4 py-2 rounded">Mark In Progress</button>
                        <button onClick={() => handleUpdateStatus(job.id, 'COMPLETED')} className="bg-green-600 text-white px-4 py-2 rounded">Mark Completed</button>
                        <button onClick={() => setActiveJob(null)} className="text-gray-500 underline">Cancel</button>
                      </div>
                    </div>
                  ) : (
                    <button onClick={() => setActiveJob(job.id)} className="bg-navy text-white px-4 py-2 rounded">Update Progress</button>
                  )}
                </div>
              )}
            </div>
          ))}
          {jobs.length === 0 && <p className="text-gray-500">No jobs assigned to you yet.</p>}
        </div>
      )}
    </div>
  );
}

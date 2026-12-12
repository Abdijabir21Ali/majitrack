import { useState, useEffect } from 'react';
import api from '../services/api';

export default function ReportIssueModal({ isOpen, onClose, onSuccess }) {
  const [waterPoints, setWaterPoints] = useState([]);
  const [form, setForm] = useState({ 
    title: '', 
    description: '', 
    category: 'PUMP_FAILURE', 
    severity: 'MEDIUM', 
    waterPointId: '' 
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      api.get('/water-points')
        .then(res => {
          setWaterPoints(res.data);
          if (res.data.length > 0) setForm(prev => ({ ...prev, waterPointId: res.data[0].id }));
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
      await api.post('/reports', form);
      onSuccess();
      onClose();
      // Reset form
      setForm({ title: '', description: '', category: 'PUMP_FAILURE', severity: 'MEDIUM', waterPointId: waterPoints[0]?.id || '' });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6">
        <h2 className="text-2xl font-bold text-navy mb-1">Report an Issue</h2>
        <p className="text-gray-500 text-sm mb-6">Help us keep the water flowing by reporting breakdowns.</p>
        
        {error && <p className="text-red-500 text-sm mb-4 bg-red-50 p-2 rounded">{error}</p>}
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Water Point</label>
            <select name="waterPointId" value={form.waterPointId} onChange={handleChange} required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none">
              {waterPoints.map(wp => (
                <option key={wp.id} value={wp.id}>{wp.name} - {wp.community.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Issue Title</label>
            <input name="title" value={form.title} onChange={handleChange} required
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none" placeholder="e.g. Pump handle is broken" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select name="category" value={form.category} onChange={handleChange} required
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none">
                <option value="PUMP_FAILURE">Pump Failure</option>
                <option value="PIPE_LEAKAGE">Pipe Leakage</option>
                <option value="NO_WATER">No Water</option>
                <option value="ELECTRICAL_FAILURE">Electrical Failure</option>
                <option value="CONTAMINATION_CONCERN">Contamination Concern</option>
                <option value="STRUCTURAL_DAMAGE">Structural Damage</option>
                <option value="OTHER">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Severity</label>
              <select name="severity" value={form.severity} onChange={handleChange} required
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none">
                <option value="LOW">Low</option>
                <option value="MEDIUM">Medium</option>
                <option value="HIGH">High</option>
                <option value="CRITICAL">Critical</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} required rows="3"
              className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none resize-none" placeholder="Describe what went wrong..."></textarea>
          </div>
          
          <div className="flex gap-3 mt-6">
            <button type="button" onClick={onClose} className="flex-1 py-2 border rounded-lg text-gray-600 hover:bg-gray-50 transition">Cancel</button>
            <button type="submit" disabled={loading} className="flex-1 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition disabled:opacity-50">
              {loading ? 'Submitting...' : 'Submit Report'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

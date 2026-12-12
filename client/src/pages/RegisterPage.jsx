import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

export default function RegisterPage() {
  const [communities, setCommunities] = useState([]);
  const [form, setForm] = useState({ fullName: '', email: '', password: '', communityId: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Use standard axios here, NOT the api instance with the interceptor, 
    // because we don't need (and shouldn't send) a token for public registration.
    axios.get(`${import.meta.env.VITE_API_URL}/communities`)
      .then(res => {
        setCommunities(res.data);
        if (res.data.length > 0) setForm(prev => ({ ...prev, communityId: res.data[0].id }));
      })
      .catch(err => {
        console.error("Failed to load communities", err);
        setError("Could not load communities. Please try again later.");
      });
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/auth/register`, { ...form, role: 'RESIDENT' });
      alert('Registration successful! Please log in.');
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-navy mb-2">Create an Account</h1>
          <p className="text-gray-500">Join MajiTrack as a Resident</p>
        </div>
        
        {error && <div className="mb-4 p-3 bg-red-50 text-red-600 rounded-lg text-sm">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input name="fullName" value={form.fullName} onChange={handleChange} required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none" placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none" placeholder="••••••••" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Community</label>
            <select name="communityId" value={form.communityId} onChange={handleChange} required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-teal outline-none">
              {communities.length === 0 && <option value="">Loading...</option>}
              {communities.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <button type="submit" disabled={loading}
            className="w-full bg-teal text-white font-bold py-3 rounded-lg hover:bg-teal-600 transition mt-4">
            {loading ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account? <Link to="/login" className="text-teal font-semibold hover:underline">Log in</Link>
        </p>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-white">
      {/* Left side - Hero */}
      <div className="hidden lg:flex lg:w-1/2 bg-navy flex-col justify-center p-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[url('https://images.unsplash.com/photo-1541887047982-925c20d53ca6')] bg-cover bg-center"></div>
        <div className="relative z-10">
          <h1 className="text-5xl font-bold text-white mb-6 leading-tight">Reliable Water.<br/>Connected Communities.</h1>
          <p className="text-blue-200 text-lg max-w-md">Join the central water infrastructure management platform. Monitor, report, and coordinate repairs effortlessly.</p>
        </div>
      </div>

      {/* Right side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-10">
            <h2 className="text-3xl font-extrabold text-navy mb-2">Welcome to MajiTrack</h2>
            <p className="text-gray-500">Sign in to your account to continue.</p>
          </div>

          {error && <div className="mb-4 p-3 bg-red-50 text-red-600 border border-red-200 rounded-lg text-sm">{error}</div>}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal focus:border-teal transition outline-none"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                required
                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-teal focus:border-teal transition outline-none"
                placeholder="••••••••"
              />
            </div>
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-teal hover:bg-teal-600 text-white font-bold py-3 rounded-lg transition duration-200 shadow-lg shadow-teal/30 disabled:opacity-70"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
          
          <div className="mt-8 text-xs text-gray-400 bg-gray-50 p-4 rounded-lg">
            <p className="font-semibold text-gray-600 mb-1">Demo Accounts (Password: password123)</p>
            <p>Coordinator: coordinator@majitrack.com</p>
            <p>Operator: operator@majitrack.com</p>
            <p>Technician: technician@majitrack.com</p>
            <p>Resident: resident@majitrack.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}

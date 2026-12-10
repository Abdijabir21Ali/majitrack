import { Outlet, Navigate, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();

  if (!user) return <Navigate to="/login" replace />;

  const navLinks = [
    { name: 'Dashboard Overview', path: '/dashboard' },
    { name: 'Water Points', path: '/water-points' },
    { name: 'Reports', path: '/reports' },
  ];

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <aside className="w-64 bg-navy text-white flex flex-col shadow-xl z-20">
        <div className="h-20 flex items-center px-6 border-b border-navy-700">
          <div className="w-8 h-8 rounded-full bg-teal flex items-center justify-center font-bold text-lg mr-3">M</div>
          <h1 className="text-xl font-bold tracking-wider">MajiTrack</h1>
        </div>
        
        <div className="flex-1 py-6 px-4 space-y-2">
          {navLinks.map((link) => (
            <Link 
              key={link.path} 
              to={link.path}
              className={`block px-4 py-3 rounded-lg transition ${location.pathname === link.path ? 'bg-teal text-white' : 'text-gray-300 hover:bg-white/10'}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        <div className="p-4 border-t border-navy-700">
          <div className="flex items-center mb-4">
            <div className="w-10 h-10 rounded-full bg-navy-600 flex items-center justify-center mr-3">
              {user.fullName.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-medium text-white">{user.fullName}</p>
              <p className="text-xs text-teal-400 capitalize">{user.role.replace('_', ' ')}</p>
            </div>
          </div>
          <button onClick={logout} className="w-full text-left text-sm text-red-400 hover:text-red-300 transition px-4 py-2">
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className="h-20 bg-white border-b flex items-center justify-between px-8 z-10">
          <h2 className="text-2xl font-semibold text-gray-800">
            {navLinks.find(l => l.path === location.pathname)?.name || 'Dashboard'}
          </h2>
          <div className="flex items-center space-x-4">
            <span className="text-sm font-medium bg-green-100 text-green-700 px-3 py-1 rounded-full">System Live</span>
          </div>
        </header>
        
        {/* Page Content */}
        <div className="flex-1 overflow-auto p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

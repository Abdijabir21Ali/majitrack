import { useAuth } from '../context/AuthContext';

export default function DashboardOverview() {
  const { user } = useAuth();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-navy mb-2">Welcome back, {user.fullName.split(' ')[0]}!</h1>
        <p className="text-gray-500">Here is the latest overview of the water infrastructure.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {[
          { label: 'Total Water Points', value: '120', color: 'border-blue-500' },
          { label: 'Operational', value: '95', color: 'border-teal-500' },
          { label: 'Under Maintenance', value: '15', color: 'border-amber-500' },
          { label: 'Open Reports', value: '8', color: 'border-red-500' },
        ].map((stat, i) => (
          <div key={i} className={`bg-white p-6 rounded-xl shadow-sm border-l-4 ${stat.color}`}>
            <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{stat.label}</p>
            <p className="text-3xl font-bold text-navy mt-2">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center">
        <p className="text-gray-500">Recent activity and charts will appear here as you build out the modules.</p>
      </div>
    </div>
  );
}

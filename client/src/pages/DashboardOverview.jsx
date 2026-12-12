import { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function DashboardOverview() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get('/dashboard/stats')
      .then(res => setStats(res.data))
      .catch(console.error);
  }, []);

  const renderCards = () => {
    if (!stats) return <p>Loading stats...</p>;

    if (user.role === 'RESIDENT') {
      return (
        <>
          <Card label="My Open Reports" value={stats.myOpenReports} color="border-red-500" />
          <Card label="My Resolved Reports" value={stats.myResolvedReports} color="border-green-500" />
          <Card label="Community Water Points" value={stats.communityWaterPoints} color="border-blue-500" />
        </>
      );
    }

    if (user.role === 'TECHNICIAN') {
      return (
        <>
          <Card label="Active Jobs" value={stats.activeJobs} color="border-amber-500" />
          <Card label="Completed Jobs" value={stats.completedJobs} color="border-green-500" />
        </>
      );
    }

    return (
      <>
        <Card label="Total Water Points" value={stats.totalWaterPoints} color="border-blue-500" />
        <Card label="Operational" value={stats.operational} color="border-teal-500" />
        <Card label="Open Reports" value={stats.openReports} color="border-red-500" />
        <Card label="Resolved Reports" value={stats.resolvedReports} color="border-green-500" />
      </>
    );
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-navy mb-2">Welcome back, {user.fullName.split(' ')[0]}!</h1>
        <p className="text-gray-500">Here is your role-specific overview.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {renderCards()}
      </div>
    </div>
  );
}

function Card({ label, value, color }) {
  return (
    <div className={`bg-white p-6 rounded-xl shadow-sm border-l-4 ${color}`}>
      <p className="text-sm font-medium text-gray-500 uppercase tracking-wider">{label}</p>
      <p className="text-3xl font-bold text-navy mt-2">{value}</p>
    </div>
  );
}

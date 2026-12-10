import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardOverview from './pages/DashboardOverview';
import WaterPointsPage from './pages/WaterPointsPage';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardOverview />} />
        <Route path="water-points" element={<WaterPointsPage />} />
        <Route path="reports" element={<div className="text-gray-500">Reports Module Coming Soon</div>} />
      </Route>
    </Routes>
  );
}

export default App;

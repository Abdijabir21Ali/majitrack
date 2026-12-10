import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import DashboardLayout from './layouts/DashboardLayout';
import DashboardOverview from './pages/DashboardOverview';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      
      {/* Protected Routes */}
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardOverview />} />
        {/* Placeholders for future pages */}
        <Route path="water-points" element={<div className="text-gray-500">Water Points Module Coming Soon</div>} />
        <Route path="reports" element={<div className="text-gray-500">Reports Module Coming Soon</div>} />
      </Route>
    </Routes>
  );
}

export default App;

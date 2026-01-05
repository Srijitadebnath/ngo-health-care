import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import Layout from './components/Layout';
import LandingPage from './pages/Landing/LandingPage';
import { Login } from './pages/Auth/Login';
import RoleSelection from './pages/RoleSelection';
import VolunteerDashboard from './pages/Dashboards/VolunteerDashboard';
import HealthWorkerDashboard from './pages/Dashboards/HealthWorkerDashboard';
import AdminDashboard from './pages/Dashboards/AdminDashboard';
import CommunicationModel from './pages/Communication';
import BeneficiariesPage from './pages/Beneficiaries';
import CampsPage from './pages/Camps';
import ReportsPage from './pages/Reports';
import Settings from './pages/Settings';

// Protected Route Wrapper
const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading...</div>; // Simplify for verify
  if (!user) return <Navigate to="/login" replace />;
  return children;
};

function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />

            {/* App Routes */}
            <Route path="/app" element={<ProtectedRoute><Layout /></ProtectedRoute>}>
              <Route index element={<Navigate to="/app/roles" replace />} />
              <Route path="roles" element={<RoleSelection />} />

              {/* Dashboards */}
              <Route path="dashboard/volunteer" element={<VolunteerDashboard />} />
              <Route path="dashboard/worker" element={<HealthWorkerDashboard />} />
              <Route path="dashboard/admin" element={<AdminDashboard />} />

              {/* Features */}
              <Route path="beneficiaries" element={<BeneficiariesPage />} />
              <Route path="camps" element={<CampsPage />} />
              <Route path="reports" element={<ReportsPage />} />
              <Route path="communication" element={<CommunicationModel />} />
              <Route path="messages" element={<CommunicationModel />} />
              <Route path="settings" element={<Settings />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Router>
      </DataProvider>
    </AuthProvider>
  );
}

export default App;

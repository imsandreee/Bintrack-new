import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { UserRole } from './types';
import { Layout } from './components/Layout';
import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminMap } from './pages/admin/AdminMap';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminBins } from './pages/admin/AdminBins';
import { AdminReports } from './pages/admin/AdminReports';
import { CollectorDashboard } from './pages/collector/CollectorDashboard';
import { CollectorAlerts } from './pages/collector/CollectorAlerts';
import { CitizenDashboard } from './pages/citizen/CitizenDashboard';
import { BinProvider } from './contexts/BinContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { UserProvider } from './contexts/UserContext';
import { Loader2 } from 'lucide-react';

// Helper component for route protection
const ProtectedRoute = ({ children, allowedRoles }: { children: React.ReactNode, allowedRoles: UserRole[] }) => {
  const { user, isLoading } = useAuth();
  
  if (isLoading) {
    return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-brand-600 w-8 h-8" /></div>;
  }
  
  if (!user) return <Navigate to="/login" />;
  if (!allowedRoles.includes(user.role)) return <Navigate to="/" />;
  
  return <>{children}</>;
};

// Redirect component based on role
const DashboardRedirect = () => {
  const { user, isLoading } = useAuth();
  
  if (isLoading) return <div className="h-screen flex items-center justify-center"><Loader2 className="animate-spin text-brand-600 w-8 h-8" /></div>;
  if (!user) return <Navigate to="/login" />;

  switch (user.role) {
    case UserRole.ADMIN: return <Navigate to="/admin/dashboard" />;
    case UserRole.COLLECTOR: return <Navigate to="/collector/dashboard" />;
    case UserRole.CITIZEN: return <Navigate to="/citizen/dashboard" />;
    default: return <Navigate to="/" />;
  }
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <AuthProvider>
        <UserProvider>
          <BinProvider>
            <Layout>
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<Landing />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/dashboard-redirect" element={<DashboardRedirect />} />

                {/* Admin Routes */}
                <Route path="/admin/dashboard" element={
                  <ProtectedRoute allowedRoles={[UserRole.ADMIN]}>
                    <AdminDashboard />
                  </ProtectedRoute>
                } />
                <Route path="/admin/map" element={
                  <ProtectedRoute allowedRoles={[UserRole.ADMIN]}>
                    <AdminMap />
                  </ProtectedRoute>
                } />
                <Route path="/admin/bins" element={
                  <ProtectedRoute allowedRoles={[UserRole.ADMIN]}>
                    <AdminBins />
                  </ProtectedRoute>
                } />
                <Route path="/admin/users" element={
                  <ProtectedRoute allowedRoles={[UserRole.ADMIN]}>
                    <AdminUsers />
                  </ProtectedRoute>
                } />
                <Route path="/admin/reports" element={
                  <ProtectedRoute allowedRoles={[UserRole.ADMIN]}>
                    <AdminReports />
                  </ProtectedRoute>
                } />

                {/* Collector Routes */}
                <Route path="/collector/dashboard" element={
                  <ProtectedRoute allowedRoles={[UserRole.COLLECTOR]}>
                    <CollectorDashboard />
                  </ProtectedRoute>
                } />
                <Route path="/collector/alerts" element={
                  <ProtectedRoute allowedRoles={[UserRole.COLLECTOR]}>
                    <CollectorAlerts />
                  </ProtectedRoute>
                } />

                {/* Citizen Routes */}
                <Route path="/citizen/dashboard" element={
                  <ProtectedRoute allowedRoles={[UserRole.CITIZEN]}>
                    <CitizenDashboard />
                  </ProtectedRoute>
                } />
                <Route path="/citizen/report" element={
                   <ProtectedRoute allowedRoles={[UserRole.CITIZEN]}>
                     <CitizenDashboard /> {/* Shows report form logic inside */}
                   </ProtectedRoute>
                 } />

                {/* Fallback */}
                <Route path="*" element={<Navigate to="/" />} />
              </Routes>
            </Layout>
          </BinProvider>
        </UserProvider>
      </AuthProvider>
    </HashRouter>
  );
};

export default App;
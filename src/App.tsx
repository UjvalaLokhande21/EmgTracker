import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeContext';
import { Toaster } from 'sonner';
import { Navbar } from './components/Navbar';
import { LandingPage } from './components/LandingPage';
import { LoginPage } from './components/LoginPage';
import { SignupPage } from './components/SignupPage';
import { DashboardLayout } from './components/DashboardLayout';
import { UserDashboard } from './components/UserDashboard';
import { AmbulanceDashboard } from './components/AmbulanceDashboard';
import { HospitalDashboard } from './components/HospitalDashboard';
import { StatusTracker } from './components/StatusTracker';

export default function App() {
  return (
    <ThemeProvider>
      <Toaster position="top-right" richColors />
      <Router>
        <div className="min-h-screen bg-white dark:bg-slate-950 transition-colors duration-300">
          <Navbar />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            
            {/* User Dashboard */}
            <Route path="/dashboard/user" element={
              <DashboardLayout role="user">
                <UserDashboard />
              </DashboardLayout>
            } />
            <Route path="/dashboard/user/status" element={
              <DashboardLayout role="user">
                <StatusTracker />
              </DashboardLayout>
            } />

            {/* Ambulance Dashboard */}
            <Route path="/dashboard/ambulance" element={
              <DashboardLayout role="ambulance">
                <AmbulanceDashboard />
              </DashboardLayout>
            } />

            {/* Hospital Dashboard */}
            <Route path="/dashboard/hospital" element={
              <DashboardLayout role="hospital">
                <HospitalDashboard />
              </DashboardLayout>
            } />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

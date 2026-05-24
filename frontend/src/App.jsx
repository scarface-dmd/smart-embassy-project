import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';

// Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import AIChat from './pages/AIChat';
import DocChecker from './pages/DocChecker';
import EmbassyFinder from './pages/EmbassyFinder';
import VisaPassportSolver from './pages/VisaPassportSolver';
import LaborComplaint from './pages/LaborComplaint';
import EmergencySupport from './pages/EmergencySupport';
import VideoRecommendation from './pages/VideoRecommendation';
import AdminDashboard from './pages/AdminDashboard';
import Login from './pages/Login';
import Register from './pages/Register';

// Protected Route for Authenticated Users
const PrivateRoute = ({ children }) => {
  const { user, loading } = useAuth();
  if (loading) return null;
  return user ? children : <Navigate to="/login" replace />;
};

// Protected Route for Admin only
const AdminRoute = ({ children }) => {
  const { user, isAdmin, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  return isAdmin ? children : <Navigate to="/dashboard" replace />;
};

// Main Layout Wrapper
const AppLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc]">
      <Navbar onMenuClick={() => setSidebarOpen(true)} />
      
      <div className="flex-1 flex overflow-hidden">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        
        <main className="flex-1 flex flex-col overflow-y-auto relative z-0">
          <Routes>
            <Route path="/" element={<Home />} />
            
            {/* Authenticated user routes */}
            <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
            <Route path="/labor-complaint" element={<PrivateRoute><LaborComplaint /></PrivateRoute>} />
            <Route path="/emergency-support" element={<PrivateRoute><EmergencySupport /></PrivateRoute>} />
            
            {/* Authenticated assistant tools */}
            <Route path="/ai-chat" element={<PrivateRoute><AIChat /></PrivateRoute>} />
            <Route path="/doc-checker" element={<PrivateRoute><DocChecker /></PrivateRoute>} />
            <Route path="/embassy-finder" element={<PrivateRoute><EmbassyFinder /></PrivateRoute>} />
            <Route path="/visa-solver" element={<PrivateRoute><VisaPassportSolver /></PrivateRoute>} />
            <Route path="/videos" element={<PrivateRoute><VideoRecommendation /></PrivateRoute>} />
            
            {/* Admin only route */}
            <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            
            {/* Auth pages */}
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
          <Footer />
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <LanguageProvider>
          <AppLayout />
        </LanguageProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

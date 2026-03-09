import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { ProtectedRoute } from './components/ProtectedRoute';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Pages
import { Login } from './pages/Login';
import { AdminDashboard } from './pages/AdminDashboard';
import { StudentManager } from './pages/StudentManager';
import { StudentDashboard } from './pages/StudentDashboard';
import { StudentSettings } from './pages/StudentSettings';
import { AdminSettings } from './pages/AdminSettings';
import { AdminSchedule } from './pages/AdminSchedule';
import { AdminPayments } from './pages/AdminPayments';
import { StudentPayments } from './pages/StudentPayments';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
      <Router>
        <Routes>
          {/* Public Route */}
          <Route path="/login" element={<Login />} />
          
          {/* Default Route */}
          <Route path="/" element={<Navigate to="/login" replace />} />

          {/* Admin Protected Routes */}
          <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
            <Route path="/admin/dashboard" element={<AdminDashboard />} />
            <Route path="/admin/students" element={<StudentManager />} />
            <Route path="/admin/schedule" element={<AdminSchedule />} />
            <Route path="/admin/payments" element={<AdminPayments />} />
            <Route path="/admin/settings" element={<AdminSettings />} />
          </Route>

          {/* Student Protected Routes */}
          <Route element={<ProtectedRoute allowedRoles={['student']} />}>
            <Route path="/student/dashboard" element={<StudentDashboard />} />
            <Route path="/student/payments" element={<StudentPayments />} />
            <Route path="/student/settings" element={<StudentSettings />} />
          </Route>

          {/* Catch-all */}
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </Router>
      <ToastContainer
        position="bottom-right"
        autoClose={4000}
        theme="dark"
        toastStyle={{
          backgroundColor: '#333333',
          color: '#FFFFFF',
          border: '1px solid #444444',
        }}
      />
    </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

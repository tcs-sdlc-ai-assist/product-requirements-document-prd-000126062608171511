import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { getSession, logout } from './utils/authManager';
import { ProtectedRoute, AdminRoute } from './utils/sessionGuard';
import Layout from './components/layout/Layout';
import ErrorBoundary from './components/layout/ErrorBoundary';
import { useToast, ToastContainer } from './components/shared/Toast';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import BlogList from './pages/BlogList';
import BlogEditor from './pages/BlogEditor';
import BlogDetail from './pages/BlogDetail';
import AdminDashboard from './pages/AdminDashboard';
import UserManagement from './pages/UserManagement';

/**
 * Inner app component rendered inside BrowserRouter so useNavigate is available.
 */
function AppRoutes() {
  const [session, setSession] = useState(null);
  const { toasts, addToast, removeToast } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    try {
      const stored = getSession();
      if (stored) {
        setSession(stored);
      }
    } catch {
      setSession(null);
    }
  }, []);

  const handleLogin = useCallback(
    (user) => {
      try {
        const current = getSession();
        setSession(current);
        addToast(`Welcome back, ${user?.username || 'user'}!`, 'success');
        navigate('/blogs');
      } catch {
        addToast('Login succeeded but session could not be loaded.', 'error');
      }
    },
    [addToast, navigate]
  );

  const handleLogout = useCallback(() => {
    try {
      logout();
      setSession(null);
      addToast('You have been logged out.', 'info');
      navigate('/');
    } catch {
      setSession(null);
      navigate('/');
    }
  }, [addToast, navigate]);

  return (
    <Layout session={session} onLogout={handleLogout}>
      <Routes>
        {/* Public routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login onLogin={handleLogin} />} />
        <Route path="/register" element={<Register />} />

        {/* Protected routes */}
        <Route
          path="/blogs"
          element={
            <ProtectedRoute session={session}>
              <BlogList session={session} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/blogs/new"
          element={
            <ProtectedRoute session={session}>
              <BlogEditor session={session} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/blogs/:postId"
          element={
            <ProtectedRoute session={session}>
              <BlogDetail session={session} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/blogs/:postId/edit"
          element={
            <ProtectedRoute session={session}>
              <BlogEditor session={session} />
            </ProtectedRoute>
          }
        />

        {/* Admin routes */}
        <Route
          path="/admin"
          element={
            <AdminRoute session={session}>
              <AdminDashboard session={session} />
            </AdminRoute>
          }
        />
        <Route
          path="/users"
          element={
            <AdminRoute session={session}>
              <UserManagement session={session} />
            </AdminRoute>
          }
        />
      </Routes>

      <ToastContainer toasts={toasts} onDismiss={removeToast} />
    </Layout>
  );
}

/**
 * Root application component.
 * Wraps everything in ErrorBoundary and BrowserRouter.
 */
export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ErrorBoundary>
  );
}

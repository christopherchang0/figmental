import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext.jsx';
import { SavedProvider } from './context/SavedContext.jsx';
import Layout from './components/layout/Layout.jsx';
import Home from './pages/Home.jsx';
import Videos from './pages/Videos.jsx';
import Stories from './pages/Stories.jsx';
import Chat from './pages/Chat.jsx';
import Saved from './pages/Saved.jsx';
import Auth from './pages/Auth.jsx';
import Admin from './pages/Admin.jsx';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="h-screen flex items-center justify-center"><Spinner /></div>;
  if (!user) return <Navigate to="/auth" replace />;
  return children;
}

function AdminRoute({ children }) {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user || user.user_metadata?.role !== 'admin') return <Navigate to="/" replace />;
  return children;
}

function Spinner() {
  return (
    <div className="w-8 h-8 border-4 border-uplift-200 border-t-uplift-600 rounded-full animate-spin" />
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <SavedProvider>
          <Routes>
            <Route path="/auth" element={<Auth />} />
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/videos" element={<Videos />} />
              <Route path="/stories" element={<Stories />} />
              <Route path="/chat" element={<ProtectedRoute><Chat /></ProtectedRoute>} />
              <Route path="/saved" element={<ProtectedRoute><Saved /></ProtectedRoute>} />
              <Route path="/admin" element={<AdminRoute><Admin /></AdminRoute>} />
            </Route>
          </Routes>
        </SavedProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

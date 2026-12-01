import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Loader2 } from 'lucide-react';

const ProtectedRoute = ({ children }) => {
  const location = useLocation();
  const { isAuthenticated, user, loading } = useAuth();

  // Check if this render pass has an OAuth callback token in the URL
  const searchParams = new URLSearchParams(
    location.search || (typeof window !== 'undefined' ? window.location.search : '')
  );
  const isOAuthPending = Boolean(searchParams.get('token') || searchParams.get('oauth'));

  // While validating session from backend or completing OAuth handshake, display clean loading state
  if (loading || (isOAuthPending && (!isAuthenticated || !user))) {
    return (
      <div className="min-h-screen bg-[#050D18] flex flex-col items-center justify-center gap-3 text-white">
        <Loader2 className="w-8 h-8 text-[#F5B942] animate-spin" />
        <p className="font-serif-title text-sm tracking-wide">
          Verifying your BharatVerse session...
        </p>
      </div>
    );
  }

  // If unauthenticated, redirect to /login with state to allow return
  if (!isAuthenticated || !user) {
    return (
      <Navigate 
        to="/login" 
        state={{ 
          from: location, 
          authRequired: true,
          error: "Please sign in to access this feature. Join BharatVerse to explore India's history, culture and heritage.",
        }} 
        replace 
      />
    );
  }

  // If user role is admin, redirect away from student dashboard with notice
  if (user && user.role === 'admin') {
    return (
      <Navigate 
        to="/login" 
        state={{ error: 'Admin accounts must use the Administrative Console.' }} 
        replace 
      />
    );
  }

  return children;
};

export default ProtectedRoute;

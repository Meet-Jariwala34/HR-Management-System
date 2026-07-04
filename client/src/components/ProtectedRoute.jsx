import React, { useContext } from 'react';
import { Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

export default function ProtectedRoute({ children, allowedRoles }) {
  const { user, loading } = useContext(AuthContext);

  // 1. Wait for the context to finish checking localStorage
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-indigo-500">
        {/* You can replace this with a nice spinner later */}
        <div className="animate-pulse font-bold text-xl">Loading HRMS...</div>
      </div>
    );
  }

  // 2. If no user is logged in, kick them back to the Auth page
  if (!user) {
    return <Navigate to="/login" replace />; // Assuming '/' is your AuthPage
  }

  // 3. (Optional but powerful) Role-based access control
  // If we pass specific roles to this route, check if the user is allowed
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    // If an employee tries to access an admin page, send them to their dashboard
    return <Navigate to="/login" replace />;
  }

  // 4. If they pass all checks, render the page!
  return children;
}
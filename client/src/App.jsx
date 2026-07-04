import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AuthPage from './pages/AUTH/AuthPage';
import Home from './pages/Home/Home';
import Profile from './pages/Profile/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import Add from './pages/Profile/AddEmployee';

function App() {
  return (
    <Routes>
      {/* PUBLIC ROUTE: Anyone can see the login/signup page */}
      <Route path="/login" element={<AuthPage />} />

      {/* PROTECTED ROUTES: Must be logged in to see these */}
      <Route 
        path="/" 
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } 
      />
      
      <Route 
        path="/profile" 
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } 
      />

      <Route 
        path="/add" 
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Add/>
          </ProtectedRoute>
        } 
      />

      {/* ADMIN-ONLY ROUTE EXAMPLE: Only admins can see this specific page */}
      <Route 
        path="/admin-settings" 
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <div>Admin Settings Page (You will build this later)</div>
          </ProtectedRoute>
        } 
      />
    </Routes>
  );
}

export default App;
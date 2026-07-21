import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import TaxiListPage from './pages/TaxiListPage';
import CustomerListPage from './pages/CustomerListPage';
import NewBookingPage from './pages/NewBookingPage';
import BookingListPage from './pages/BookingListPage';
import TrackingPage from './pages/TrackingPage';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Protected routes */}
          <Route
            path="/taxis"
            element={
              <ProtectedRoute>
                <Layout><TaxiListPage /></Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/customers"
            element={
              <ProtectedRoute>
                <Layout><CustomerListPage /></Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/bookings"
            element={
              <ProtectedRoute>
                <Layout><BookingListPage /></Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/bookings/new"
            element={
              <ProtectedRoute>
                <Layout><NewBookingPage /></Layout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/tracking"
            element={
              <ProtectedRoute>
                <Layout><TrackingPage /></Layout>
              </ProtectedRoute>
            }
          />

          {/* Default redirect */}
          <Route path="/" element={<Navigate to="/taxis" replace />} />
          <Route path="*" element={<Navigate to="/taxis" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

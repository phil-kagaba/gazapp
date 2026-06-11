import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Layouts
import MainLayout from '../layouts/MainLayout';
import CustomerLayout from '../layouts/CustomerLayout';
import SellerLayout from '../layouts/SellerLayout';

// Pages
import Landing from '../pages/Landing';
import Login from '../pages/Login';
import Register from '../pages/Register';
import CustomerDashboard from '../pages/CustomerDashboard';
import CustomerProducts from '../pages/CustomerProducts';
import Cart from '../pages/Cart';
import Checkout from '../pages/Checkout';
import OrderTracking from '../pages/OrderTracking';
import CustomerProfile from '../pages/CustomerProfile';
import SellerDashboard from '../pages/SellerDashboard';
import SellerProducts from '../pages/SellerProducts';
import SellerOrders from '../pages/SellerOrders';
import SellerInventory from '../pages/SellerInventory';
import SellerDeliveries from '../pages/SellerDeliveries';
import SellerProfile from '../pages/SellerProfile';

// Protected Route Component
const ProtectedRoute = ({ children, userType }) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (userType && user?.type !== userType) {
    return <Navigate to="/" replace />;
  }

  return children;
};

const AppRoutes = () => {
  return (
    <Routes>
      {/* Public Routes */}
      <Route
        path="/"
        element={
          <MainLayout>
            <Landing />
          </MainLayout>
        }
      />
      <Route
        path="/login"
        element={
          <MainLayout>
            <Login />
          </MainLayout>
        }
      />
      <Route
        path="/register"
        element={
          <MainLayout>
            <Register />
          </MainLayout>
        }
      />

      {/* Customer Routes */}
      <Route
        path="/customer/dashboard"
        element={
          <ProtectedRoute userType="customer">
            <CustomerLayout>
              <CustomerDashboard />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/products"
        element={
          <ProtectedRoute userType="customer">
            <CustomerLayout>
              <CustomerProducts />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/cart"
        element={
          <ProtectedRoute userType="customer">
            <CustomerLayout>
              <Cart />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/checkout"
        element={
          <ProtectedRoute userType="customer">
            <CustomerLayout>
              <Checkout />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/orders"
        element={
          <ProtectedRoute userType="customer">
            <CustomerLayout>
              <OrderTracking />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/tracking"
        element={
          <ProtectedRoute userType="customer">
            <CustomerLayout>
              <OrderTracking />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/profile"
        element={
          <ProtectedRoute userType="customer">
            <CustomerLayout>
              <CustomerProfile />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/customer/settings"
        element={
          <ProtectedRoute userType="customer">
            <CustomerLayout>
              <CustomerProfile />
            </CustomerLayout>
          </ProtectedRoute>
        }
      />

      {/* Seller Routes */}
      <Route
        path="/seller/dashboard"
        element={
          <ProtectedRoute userType="seller">
            <SellerLayout>
              <SellerDashboard />
            </SellerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/seller/products"
        element={
          <ProtectedRoute userType="seller">
            <SellerLayout>
              <SellerProducts />
            </SellerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/seller/orders"
        element={
          <ProtectedRoute userType="seller">
            <SellerLayout>
              <SellerOrders />
            </SellerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/seller/inventory"
        element={
          <ProtectedRoute userType="seller">
            <SellerLayout>
              <SellerInventory />
            </SellerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/seller/deliveries"
        element={
          <ProtectedRoute userType="seller">
            <SellerLayout>
              <SellerDeliveries />
            </SellerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/seller/analytics"
        element={
          <ProtectedRoute userType="seller">
            <SellerLayout>
              <SellerDashboard />
            </SellerLayout>
          </ProtectedRoute>
        }
      />
      <Route
        path="/seller/profile"
        element={
          <ProtectedRoute userType="seller">
            <SellerLayout>
              <SellerProfile />
            </SellerLayout>
          </ProtectedRoute>
        }
      />

      {/* Catch all - 404 */}
      <Route
        path="*"
        element={
          <MainLayout>
            <div
              style={{
                textAlign: 'center',
                padding: '4rem 2rem',
                minHeight: '60vh',
              }}
            >
              <h1>404 - Page Not Found</h1>
              <p>The page you're looking for doesn't exist.</p>
            </div>
          </MainLayout>
        }
      />
    </Routes>
  );
};

export default AppRoutes;

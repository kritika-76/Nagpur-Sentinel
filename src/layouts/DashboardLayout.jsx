import React from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import Navbar from '../components/Common/Navbar';
import Sidebar from '../components/Common/Sidebar';
import NotificationToast from '../components/Common/NotificationToast';
import { useApp } from '../context/AppContext';

const DashboardLayout = () => {
  const { user } = useApp();

  // If not authenticated, redirect to /login
  if (!user || !user.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-wrapper">
        <Navbar />
        <main className="content-area">
          <Outlet />
        </main>
      </div>
      <NotificationToast />
    </div>
  );
};

export default DashboardLayout;

import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar stays at the top of all private pages */}
      <Navbar /> 
      
      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        {/* Outlet renders the specific page (Dashboard, Students, etc.) */}
        <Outlet /> 
      </main>
    </div>
  );
};

export default Layout;
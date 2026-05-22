import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import Subjects from './pages/Subjects';
import Grades from './pages/Grades';
import Reports from './pages/Reports';
import Layout from './Components/Layout';

// Auth Guard
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem('token');
  // If no token, send them to the root (Login page)
  return token ? children : <Navigate to="/" />;
};

function App() {
  return (
    <Router>
      <Routes>
        {/* 1. Login is now the Root Page */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* 2. Private Routes wrapped in Layout */}
        <Route 
          path="/app" // You can prefix private routes with /app or similar
          element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }
        >
          {/* Dashboard now lives at /app/dashboard or just /app */}
          <Route index element={<Dashboard />} /> 
          <Route path="students" element={<Students />} />
          <Route path="subjects" element={<Subjects />} />
          <Route path="grades" element={<Grades />} />
          <Route path="reports" element={<Reports />}/>
        </Route>

        {/* Redirect any unknown routes back to login */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;
import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/' || location.pathname === '/register';
  
  if (isAuthPage) return null;

  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token'); 
    navigate('/');
  };

  return (
    <nav className="bg-slate-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <div className="flex items-center">
            <span className="text-xl font-bold tracking-wider text-blue-400">
              SGTS <span className="text-white">SYSTEM</span>
            </span>
          </div>

          {/* Desktop Menu - Requirement: All pages listed in scenario */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <Link to="/app" className="hover:bg-slate-700 px-3 py-2 rounded-md text-sm font-medium">Dashboard</Link>
              <Link to="/app/students" className="hover:bg-slate-700 px-3 py-2 rounded-md text-sm font-medium">Students</Link>
              <Link to="/app/subjects" className="hover:bg-slate-700 px-3 py-2 rounded-md text-sm font-medium">Subjects</Link>
              <Link to="/app/grades" className="hover:bg-slate-700 px-3 py-2 rounded-md text-sm font-medium">Grades</Link>
              <Link to="/app/reports" className="hover:bg-slate-700 px-3 py-2 rounded-md text-sm font-medium">Reports</Link>
              <button 
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-md text-sm font-medium transition"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Mobile Button - Requirement: Responsive design */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md hover:bg-slate-700 focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Content */}
      {isOpen && (
        <div className="md:hidden bg-slate-800 space-y-1 px-2 pt-2 pb-3 sm:px-3">
          <Link to="/app" className="block hover:bg-slate-700 px-3 py-2 rounded-md text-base font-medium">Dashboard</Link>
          <Link to="/app/students" className="block hover:bg-slate-700 px-3 py-2 rounded-md text-base font-medium">Students</Link>
          <Link to="/app/subjects" className="block hover:bg-slate-700 px-3 py-2 rounded-md text-base font-medium">Subjects</Link>
          <Link to="/app/grades" className="block hover:bg-slate-700 px-3 py-2 rounded-md text-base font-medium">Grades</Link>
          <Link to="/app/reports" className="block hover:bg-slate-700 px-3 py-2 rounded-md text-base font-medium">Reports</Link>
          <button 
            onClick={handleLogout}
            className="w-full text-left bg-red-600 hover:bg-red-700 px-3 py-2 rounded-md text-base font-medium"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
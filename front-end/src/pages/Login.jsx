import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom'; // 1. Import Link

const Login = () => {
  const [credentials, setCredentials] = useState({ Email: '', Password: '' });
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await axios.post('http://localhost:9000/api/users/login', credentials);
      if (res.data.token) {
        localStorage.setItem('token', res.data.token);
        navigate('/app'); 
      }
    } catch (err) {
      setError(err.response?.data?.message || "Connection to server failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleLogin} className="p-8 bg-white shadow-md rounded-lg w-96">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Login</h2>
        
        {error && (
          <p className="text-red-500 mb-4 text-center text-sm bg-red-50 p-2 rounded border border-red-200">
            {error}
          </p>
        )}
        
        <input 
          type="email" 
          placeholder="Email" 
          className="w-full p-2 border mb-4 rounded focus:ring-2 focus:ring-green-500 outline-none"
          onChange={(e) => setCredentials({...credentials, Email: e.target.value})} 
          required 
        />
          
        <input 
          type="password" 
          placeholder="Password" 
          className="w-full p-2 border mb-6 rounded focus:ring-2 focus:ring-green-500 outline-none"
          onChange={(e) => setCredentials({...credentials, Password: e.target.value})} 
          required 
          autoComplete="current-password" 
        />
          
        <button 
          disabled={loading}
          className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700 font-bold transition duration-200"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>

        {/* 2. Registration Link Section */}
        <div className="mt-6 text-center text-sm text-gray-600">
          Don't have an account?{' '}
          <Link 
            to="/register" 
            className="text-green-600 font-bold hover:underline"
          >
            Register here
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
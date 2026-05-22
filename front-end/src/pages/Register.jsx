import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom'; // 1. Import Link

const Register = () => {
  const [formData, setFormData] = useState({ FullName: '', Email: '', Password: '', Role: 'Student' });
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:9000/api/users/register', formData);
      setMsg("Registration successful! Redirecting...");
      setTimeout(() => navigate('/'), 2000); // 2. Navigate to root (Login)
    } catch (err) {
      setMsg("Error: " + (err.response?.data?.message || "Registration failed"));
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <form onSubmit={handleRegister} className="p-8 bg-white shadow-md rounded-lg w-96">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">Create Account</h2>
        
        {msg && (
          <p className={`mb-4 text-center text-sm p-2 rounded border ${
            msg.includes('Error') 
              ? 'text-red-500 bg-red-50 border-red-200' 
              : 'text-green-500 bg-green-50 border-green-200'
          }`}>
            {msg}
          </p>
        )}
        
        <input 
          type="text" 
          placeholder="Full Name" 
          className="w-full p-2 border mb-4 rounded focus:ring-2 focus:ring-blue-500 outline-none"
          onChange={(e) => setFormData({...formData, FullName: e.target.value})} 
          required 
        />
          
        <input 
          type="email" 
          placeholder="Email" 
          className="w-full p-2 border mb-4 rounded focus:ring-2 focus:ring-blue-500 outline-none"
          onChange={(e) => setFormData({...formData, Email: e.target.value})} 
          required 
        />
          
        <input 
          type="password" 
          autoComplete="new-password" 
          placeholder="Password" 
          className="w-full p-2 border mb-4 rounded focus:ring-2 focus:ring-blue-500 outline-none"
          onChange={(e) => setFormData({...formData, Password: e.target.value})} 
          required 
        />
          
        <select 
          className="w-full p-2 border mb-6 rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white" 
          onChange={(e) => setFormData({...formData, Role: e.target.value})}
        >
          <option value="Student">Student</option>
          <option value="Teacher">Teacher</option>
          <option value="Admin">Admin</option>
        </select>
        
        <button className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700 font-bold transition duration-200">
          Register
        </button>

        {/* 3. Link back to Login */}
        <div className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{' '}
          <Link 
            to="/" 
            className="text-blue-600 font-bold hover:underline"
          >
            Login here
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Register;
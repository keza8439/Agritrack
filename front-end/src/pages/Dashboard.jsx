import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [stats, setStats] = useState({
    studentCount: 0,
    subjectCount: 0,
    gradeCount: 0,
    recentGrades: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const API_BASE = 'http://localhost:9000/api';
        
        // Fetching data from your existing endpoints
        const [students, subjects, grades] = await Promise.all([
          axios.get(`${API_BASE}/students`),
          axios.get(`${API_BASE}/subjects`),
          axios.get(`${API_BASE}/grades`)
        ]);

        setStats({
          studentCount: students.data.length,
          subjectCount: subjects.data.length,
          gradeCount: grades.data.length,
          recentGrades: grades.data.slice(-5).reverse() // Get the last 5 entries
        });
      } catch (err) {
        console.error("Dashboard data fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  if (loading) return <div className="p-10 text-center font-bold text-slate-600">Loading Dashboard...</div>;

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-slate-800">School Management Overview</h1>
        <p className="text-slate-500">Welcome back! Here is what's happening in the system today.</p>
      </header>

      {/* KPI Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {/* Student Stat */}
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase">Total Students</p>
              <p className="text-3xl font-bold text-slate-800">{stats.studentCount}</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
               <span className="text-2xl">👥</span>
            </div>
          </div>
          <Link to="/students" className="text-blue-600 text-xs font-semibold mt-4 block hover:underline">View all students →</Link>
        </div>

        {/* Subject Stat */}
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase">Total Subjects</p>
              <p className="text-3xl font-bold text-slate-800">{stats.subjectCount}</p>
            </div>
            <div className="bg-green-100 p-3 rounded-lg text-green-600">
               <span className="text-2xl">📚</span>
            </div>
          </div>
          <Link to="/subjects" className="text-green-600 text-xs font-semibold mt-4 block hover:underline">Manage curriculum →</Link>
        </div>

        {/* Grades Stat */}
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500 uppercase">Assessments Logged</p>
              <p className="text-3xl font-bold text-slate-800">{stats.gradeCount}</p>
            </div>
            <div className="bg-purple-100 p-3 rounded-lg text-purple-600">
               <span className="text-2xl">📝</span>
            </div>
          </div>
          <Link to="/grades" className="text-purple-600 text-xs font-semibold mt-4 block hover:underline">View grade reports →</Link>
        </div>
      </div>

      {/* Recent Activity Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200">
        <div className="p-5 border-b border-slate-100">
          <h2 className="text-lg font-bold text-slate-800">Recently Added Grades</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4">Subject</th>
                <th className="px-6 py-4">Score</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stats.recentGrades.map((g) => (
                <tr key={g.GradeID} className="hover:bg-slate-50 transition">
                  <td className="px-6 py-4 font-medium text-slate-700">{g.FirstName} {g.LastName}</td>
                  <td className="px-6 py-4 text-slate-600">{g.SubjectName}</td>
                  <td className="px-6 py-4 font-bold">{g.Score}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${g.Score >= 50 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {g.Score >= 50 ? 'Pass' : 'Fail'}
                    </span>
                  </td>
                </tr>
              ))}
              {stats.recentGrades.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-6 py-10 text-center text-slate-400 italic">No recent activity found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
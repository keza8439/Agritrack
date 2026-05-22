import React, { useEffect, useMemo, useState } from 'react';
import axios from 'axios';

const Reports = () => {
  const [performance, setPerformance] = useState([]);
  const [topStudents, setTopStudents] = useState([]);
  const [subjectAvg, setSubjectAvg] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = 'http://localhost:9000/api/reports';
  const [error, setError] = useState(null);

  const safeNumber = (v) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  };

  useEffect(() => {
    const fetchReportData = async () => {
      try {
        const [perfRes, topRes, subRes] = await Promise.all([
          axios.get(`${API_URL}/student-performance`),
          axios.get(`${API_URL}/top-students`),
          axios.get(`${API_URL}/subject-average`)
        ]);
        setPerformance(perfRes.data);
        setTopStudents(topRes.data);
        setSubjectAvg(subRes.data);
      } catch (err) {
        console.error("Error loading reports:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchReportData();
  }, []);

  if (loading) return <div className="p-10 text-center font-bold text-slate-600">Generating Academic Reports...</div>;

  return (
    <div className="p-6 bg-slate-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-slate-800">Academic Analysis Reports</h1>

      {/* Top Row: Subject Averages & Top Students */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
        
        {/* Subject Average Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold mb-4 text-indigo-700 flex items-center">
            <span className="mr-2">📊</span> Subject Performance (Class Average)
          </h2>
          <div className="space-y-4">
            {subjectAvg.map((sub, index) => (
              <div key={index}>
                <div className="flex justify-between mb-1">
                  <span className="text-sm font-medium text-slate-700">{sub.SubjectName}</span>
                  <span className="text-sm font-bold text-slate-900">{Number(sub.AverageScore).toFixed(1)}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2.5">
                  <div 
                    className="bg-indigo-600 h-2.5 rounded-full" 
                    style={{ width: `${Math.min(sub.AverageScore, 100)}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top 5 Students Section */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-xl font-bold mb-4 text-amber-600 flex items-center">
            <span className="mr-2">🏆</span> Top 5 Academic Performers
          </h2>
          <div className="divide-y divide-slate-100">
            {topStudents.map((s, index) => (
              <div key={s.StudentID} className="py-3 flex justify-between items-center">
                <div className="flex items-center">
                  <span className="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold mr-3 text-sm">
                    {index + 1}
                  </span>
                  <span className="font-medium text-slate-800">{s.FirstName} {s.LastName}</span>
                </div>
                <span className="text-sm font-bold bg-slate-100 px-3 py-1 rounded-full">
                  {Number(s.AverageScore).toFixed(1)} Avg
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row: Detailed Performance Table */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="p-5 bg-slate-800 text-white">
          <h2 className="text-lg font-bold">Overall Student Performance Log</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs uppercase">
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Student Name</th>
                <th className="px-6 py-4 text-center">Avg Score</th>
                <th className="px-6 py-4 text-center">Final Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {performance.map((p) => (
                <tr key={p.StudentID} className="hover:bg-slate-50 transition">
                  <td className="px-6 py-4 text-slate-500 font-mono text-sm">{p.StudentID}</td>
                  <td className="px-6 py-4 font-semibold text-slate-800">{p.FirstName} {p.LastName}</td>
                  <td className="px-6 py-4 text-center font-bold">
                    {Number(p.AverageScore).toFixed(2)}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-4 py-1 rounded-full text-xs font-black tracking-widest ${
                      p.Status === 'PASS' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                      {p.Status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Reports;
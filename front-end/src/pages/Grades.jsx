import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Grades = () => {
  const [grades, setGrades] = useState([]);
  const [students, setStudents] = useState([]);
  const [subjects, setSubjects] = useState([]);
  const [formData, setFormData] = useState({
    Score: '', Term: 'Term 1', AcademicYear: '2026', StudentID: '', SubjectCode: ''
  });

  const API_URL = 'http://localhost:9000/api';

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      // Fetch everything to populate the dropdowns and the table
      const [gradeRes, studentRes, subjectRes] = await Promise.all([
        axios.get(`${API_URL}/grades`),
        axios.get(`${API_URL}/students`),
        axios.get(`${API_URL}/subjects`)
      ]);
      setGrades(gradeRes.data);
      setStudents(studentRes.data);
      setSubjects(subjectRes.data);
    } catch (err) {
      console.error("Data fetch failed", err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/grades`, formData);
      setFormData({ ...formData, Score: '', StudentID: '', SubjectCode: '' });
      fetchInitialData();
    } catch (err) {
      alert("Error adding grade");
    }
  };

  const deleteGrade = async (id) => {
    if (window.confirm("Remove this grade entry?")) {
      await axios.delete(`${API_URL}/grades/${id}`);
      fetchInitialData();
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-slate-800">Grade Management</h1>

      {/* FORM: Assign Grade */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <select 
          className="border p-2 rounded" 
          value={formData.StudentID} 
          onChange={(e) => setFormData({...formData, StudentID: e.target.value})} required
        >
          <option value="">Select Student</option>
          {students.map(s => <option key={s.StudentID} value={s.StudentID}>{s.FirstName} {s.LastName}</option>)}
        </select>

        <select 
          className="border p-2 rounded" 
          value={formData.SubjectCode} 
          onChange={(e) => setFormData({...formData, SubjectCode: e.target.value})} required
        >
          <option value="">Select Subject</option>
          {subjects.map(sub => <option key={sub.SubjectCode} value={sub.SubjectCode}>{sub.SubjectName}</option>)}
        </select>

        <input 
          type="number" placeholder="Score" className="border p-2 rounded"
          value={formData.Score} onChange={(e) => setFormData({...formData, Score: e.target.value})} required 
        />

        <select className="border p-2 rounded" value={formData.Term} onChange={(e) => setFormData({...formData, Term: e.target.value})}>
          <option value="Term 1">Term 1</option>
          <option value="Term 2">Term 2</option>
          <option value="Term 3">Term 3</option>
        </select>

        <input 
          type="text" placeholder="Year (e.g. 2026)" className="border p-2 rounded"
          value={formData.AcademicYear} onChange={(e) => setFormData({...formData, AcademicYear: e.target.value})} required 
        />

        <button className="bg-indigo-600 text-white p-2 rounded font-bold hover:bg-indigo-700">
          Save Grade
        </button>
      </form>

      {/* TABLE: Display Grades */}
      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 border-b">Student</th>
              <th className="p-4 border-b">Subject</th>
              <th className="p-4 border-b">Score</th>
              <th className="p-4 border-b">Term</th>
              <th className="p-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {grades.map((g) => (
              <tr key={g.GradeID} className="hover:bg-slate-50">
                <td className="p-4 border-b font-medium">{g.FirstName} {g.LastName}</td>
                <td className="p-4 border-b">{g.SubjectName}</td>
                <td className="p-4 border-b font-bold text-blue-600">{g.Score}</td>
                <td className="p-4 border-b">{g.Term} ({g.AcademicYear})</td>
                <td className="p-4 border-b">
                  <button onClick={() => deleteGrade(g.GradeID)} className="text-red-600 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Grades;
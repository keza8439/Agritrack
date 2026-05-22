import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    FirstName: '', LastName: '', DateOfBirth: '', Gender: 'Male', ClassLevel: '', ParentPhone: ''
  });

  const API_URL = 'http://localhost:9000/api/students';

  // 1. Fetch Students (READ)
  const fetchStudents = async () => {
    try {
      const res = await axios.get(API_URL);
      setStudents(res.data);
    } catch (err) {
      console.error("Error fetching students", err);
    }
  };

  useEffect(() => { fetchStudents(); }, []);

  // 2. Add Student (CREATE)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_URL, formData);
      setFormData({ FirstName: '', LastName: '', DateOfBirth: '', Gender: 'Male', ClassLevel: '', ParentPhone: '' });
      fetchStudents(); // Refresh list
    } catch (err) {
      alert("Failed to add student");
    }
  };

  // 3. Delete Student (DELETE)
  const deleteStudent = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchStudents();
      } catch (err) {
        alert("Delete failed");
      }
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-slate-800">Student Management</h1>

      {/* ADD STUDENT FORM */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <input type="text" placeholder="First Name" className="border p-2 rounded" value={formData.FirstName}
          onChange={(e) => setFormData({...formData, FirstName: e.target.value})} required />
        <input type="text" placeholder="Last Name" className="border p-2 rounded" value={formData.LastName}
          onChange={(e) => setFormData({...formData, LastName: e.target.value})} required />
        <input type="date" className="border p-2 rounded" value={formData.DateOfBirth}
          onChange={(e) => setFormData({...formData, DateOfBirth: e.target.value})} required />
        <select className="border p-2 rounded" value={formData.Gender}
          onChange={(e) => setFormData({...formData, Gender: e.target.value})}>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <input type="text" placeholder="Class Level" className="border p-2 rounded" value={formData.ClassLevel}
          onChange={(e) => setFormData({...formData, ClassLevel: e.target.value})} required />
        <input type="text" placeholder="Parent Phone" className="border p-2 rounded" value={formData.ParentPhone}
          onChange={(e) => setFormData({...formData, ParentPhone: e.target.value})} required />
        <button className="md:col-span-3 bg-blue-600 text-white p-2 rounded hover:bg-blue-700 font-bold transition">
          Add New Student
        </button>
      </form>

      {/* STUDENT LIST TABLE */}
      <div className="bg-white rounded-lg shadow overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 border-b">Name</th>
              <th className="p-4 border-b">Class</th>
              <th className="p-4 border-b">Phone</th>
              <th className="p-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={s.StudentID} className="hover:bg-slate-50">
                <td className="p-4 border-b">{s.FirstName} {s.LastName}</td>
                <td className="p-4 border-b">{s.ClassLevel}</td>
                <td className="p-4 border-b">{s.ParentPhone}</td>
                <td className="p-4 border-b">
                  <button onClick={() => deleteStudent(s.StudentID)} className="text-red-600 hover:underline">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Students;
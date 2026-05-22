import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Subjects = () => {
  const [subjects, setSubjects] = useState([]);
  const [formData, setFormData] = useState({ SubjectName: '', MaxMarks: '', PassMark: '' });
  const [loading, setLoading] = useState(true);

  const API_URL = 'http://localhost:9000/api/subjects';

  const fetchSubjects = async () => {
    try {
      const res = await axios.get(API_URL);
      setSubjects(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Failed to fetch subjects:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // POST logic matches your router.post("/")
      await axios.post(API_URL, formData);
      setFormData({ SubjectName: '', MaxMarks: '', PassMark: '' });
      fetchSubjects();
    } catch (err) {
      alert("Error adding subject. Check backend console.");
    }
  };

  const deleteSubject = async (code) => {
    if (window.confirm("Delete this subject?")) {
      try {
        // Matches your router.delete("/:id") using SubjectCode
        await axios.delete(`${API_URL}/${code}`);
        fetchSubjects();
      } catch (err) {
        alert("Delete failed.");
      }
    }
  };

  if (loading) return <div className="p-6 text-center font-bold">Loading Data...</div>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-slate-800">Subject Management</h1>

      {/* FORM: Create Subject */}
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md mb-8 grid grid-cols-1 md:grid-cols-4 gap-4">
        <input 
          type="text" placeholder="Subject Name" className="border p-2 rounded" 
          value={formData.SubjectName}
          onChange={(e) => setFormData({...formData, SubjectName: e.target.value})} required 
        />
        <input 
          type="number" placeholder="Max Marks" className="border p-2 rounded" 
          value={formData.MaxMarks}
          onChange={(e) => setFormData({...formData, MaxMarks: e.target.value})} required 
        />
        <input 
          type="number" placeholder="Pass Mark" className="border p-2 rounded" 
          value={formData.PassMark}
          onChange={(e) => setFormData({...formData, PassMark: e.target.value})} required 
        />
        <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 font-bold transition">
          Add Subject
        </button>
      </form>

      {/* TABLE: Display Subjects */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-4 border-b">Code</th>
              <th className="p-4 border-b">Subject Name</th>
              <th className="p-4 border-b">Max Marks</th>
              <th className="p-4 border-b">Pass Mark</th>
              <th className="p-4 border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {subjects.map((sub) => (
              <tr key={sub.SubjectCode} className="hover:bg-slate-50">
                <td className="p-4 border-b font-mono text-blue-600">{sub.SubjectCode}</td>
                <td className="p-4 border-b font-medium">{sub.SubjectName}</td>
                <td className="p-4 border-b">{sub.MaxMarks}</td>
                <td className="p-4 border-b">{sub.PassMark}</td>
                <td className="p-4 border-b">
                  <button 
                    onClick={() => deleteSubject(sub.SubjectCode)}
                    className="text-red-500 hover:text-red-700 font-semibold"
                  >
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

export default Subjects;
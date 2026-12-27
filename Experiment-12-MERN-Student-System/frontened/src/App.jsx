import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "http://localhost:5000/students";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    rollNo: "",
    branch: ""
  });
  const [editId, setEditId] = useState(null);

  const fetchStudents = async () => {
    const res = await axios.get(API);
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      await axios.put(`${API}/${editId}`, form);
      setEditId(null);
    } else {
      await axios.post(API, form);
    }

    setForm({ name: "", rollNo: "", branch: "" });
    fetchStudents();
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      rollNo: student.rollNo,
      branch: student.branch
    });
    setEditId(student._id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchStudents();
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Student Name"
          value={form.name}
          onChange={e => setForm({...form, name: e.target.value})}
          required
        />

        <input
          placeholder="Roll Number"
          value={form.rollNo}
          onChange={e => setForm({...form, rollNo: e.target.value})}
          required
        />

        <input
          placeholder="Branch"
          value={form.branch}
          onChange={e => setForm({...form, branch: e.target.value})}
          required
        />

        <button type="submit">
          {editId ? "Update Student" : "Add Student"}
        </button>
      </form>

      <h2>Student Records</h2>

      {students.map(student => (
        <div className="student" key={student._id}>
          <span>
            {student.name} | {student.rollNo} | {student.branch}
          </span>

          <button onClick={() => handleEdit(student)}>Edit</button>
          <button onClick={() => handleDelete(student._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default App;
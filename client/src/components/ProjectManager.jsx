import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../services/api';

const emptyProject = {
  title: '', firstname: '', lastname: '', email: '', completion: '', description: ''
};

export default function ProjectManager() {
  const { token, isAdmin } = useAuth();
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(emptyProject);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const loadProjects = async () => {
    try {
      const data = await apiRequest('/api/projects', 'GET', null, token);
      setProjects(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => { loadProjects(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingId) {
        await apiRequest(`/api/projects/${editingId}`, 'PUT', form, token);
      } else {
        await apiRequest('/api/projects', 'POST', form, token);
      }
      setForm(emptyProject);
      setEditingId(null);
      loadProjects();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (p) => {
    setForm({
      title: p.title,
      firstname: p.firstname,
      lastname: p.lastname,
      email: p.email,
      completion: p.completion ? p.completion.slice(0, 10) : '',
      description: p.description
    });
    setEditingId(p._id);
  };

  const handleDelete = async (id) => {
    await apiRequest(`/api/projects/${id}`, 'DELETE', null, token);
    loadProjects();
  };

  return (
    <div className="page">
      <h2>Projects</h2>
      {error && <p className="error">{error}</p>}

      {isAdmin && (
        <form onSubmit={handleSubmit} className="card">
          <h3>{editingId ? 'Edit Project' : 'Add Project'}</h3>
          <input placeholder="Project Title" value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input placeholder="First Name" value={form.firstname}
            onChange={(e) => setForm({ ...form, firstname: e.target.value })} required />
          <input placeholder="Last Name" value={form.lastname}
            onChange={(e) => setForm({ ...form, lastname: e.target.value })} required />
          <input type="email" placeholder="Email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input type="date" value={form.completion}
            onChange={(e) => setForm({ ...form, completion: e.target.value })} required />
          <textarea placeholder="Description" value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          <div className="btn-row">
            <button type="submit">{editingId ? 'Update' : 'Save'}</button>
            {editingId && (
              <button type="button" className="btn-secondary" onClick={() => {
                setEditingId(null); setForm(emptyProject);
              }}>Cancel</button>
            )}
          </div>
        </form>
      )}

      <div className="list">
        {projects.map((p) => (
          <div key={p._id} className="card item-card">
            <h4>{p.title}</h4>
            <p><strong>Lead:</strong> {p.firstname} {p.lastname} ({p.email})</p>
            <p><strong>Completion:</strong> {p.completion?.slice(0, 10)}</p>
            <p>{p.description}</p>
            {isAdmin && (
              <div className="btn-row">
                <button onClick={() => handleEdit(p)}>Edit</button>
                <button className="btn-danger" onClick={() => handleDelete(p._id)}>Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

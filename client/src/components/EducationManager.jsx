import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../services/api';

const emptyEdu = {
  title: '', firstname: '', lastname: '', email: '', completion: '', description: ''
};

export default function EducationManager() {
  const { token, isAdmin } = useAuth();
  const [items, setItems] = useState([]);
  const [form, setForm] = useState(emptyEdu);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const loadItems = async () => {
    try {
      const data = await apiRequest('/api/qualifications', 'GET', null, token);
      setItems(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => { loadItems(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingId) {
        await apiRequest(`/api/qualifications/${editingId}`, 'PUT', form, token);
      } else {
        await apiRequest('/api/qualifications', 'POST', form, token);
      }
      setForm(emptyEdu);
      setEditingId(null);
      loadItems();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (q) => {
    setForm({
      title: q.title,
      firstname: q.firstname,
      lastname: q.lastname,
      email: q.email,
      completion: q.completion ? q.completion.slice(0, 10) : '',
      description: q.description
    });
    setEditingId(q._id);
  };

  const handleDelete = async (id) => {
    await apiRequest(`/api/qualifications/${id}`, 'DELETE', null, token);
    loadItems();
  };

  return (
    <div className="page">
      <h2>Education / Qualifications</h2>
      {error && <p className="error">{error}</p>}

      {isAdmin && (
        <form onSubmit={handleSubmit} className="card">
          <h3>{editingId ? 'Edit Qualification' : 'Add Qualification'}</h3>
          <input placeholder="Degree / Program Title" value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })} required />
          <input placeholder="First Name" value={form.firstname}
            onChange={(e) => setForm({ ...form, firstname: e.target.value })} required />
          <input placeholder="Last Name" value={form.lastname}
            onChange={(e) => setForm({ ...form, lastname: e.target.value })} required />
          <input type="email" placeholder="Email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <input type="date" value={form.completion}
            onChange={(e) => setForm({ ...form, completion: e.target.value })} required />
          <textarea placeholder="Institution & Description" value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          <div className="btn-row">
            <button type="submit">{editingId ? 'Update' : 'Save'}</button>
            {editingId && (
              <button type="button" className="btn-secondary" onClick={() => {
                setEditingId(null); setForm(emptyEdu);
              }}>Cancel</button>
            )}
          </div>
        </form>
      )}

      <div className="list">
        {items.map((q) => (
          <div key={q._id} className="card item-card">
            <h4>{q.title}</h4>
            <p><strong>Student:</strong> {q.firstname} {q.lastname} ({q.email})</p>
            <p><strong>Completion:</strong> {q.completion?.slice(0, 10)}</p>
            <p>{q.description}</p>
            {isAdmin && (
              <div className="btn-row">
                <button onClick={() => handleEdit(q)}>Edit</button>
                <button className="btn-danger" onClick={() => handleDelete(q._id)}>Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

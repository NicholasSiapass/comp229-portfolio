import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { apiRequest } from '../services/api';

const emptyContact = { firstname: '', lastname: '', email: '', message: '' };

export default function ContactManager() {
  const { token, isAdmin } = useAuth();
  const [contacts, setContacts] = useState([]);
  const [form, setForm] = useState(emptyContact);
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState('');

  const loadContacts = async () => {
    try {
      const data = await apiRequest('/api/contacts', 'GET', null, token);
      setContacts(data);
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => { loadContacts(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      if (editingId) {
        await apiRequest(`/api/contacts/${editingId}`, 'PUT', form, token);
      } else {
        await apiRequest('/api/contacts', 'POST', form, token);
      }
      setForm(emptyContact);
      setEditingId(null);
      loadContacts();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleEdit = (item) => {
    setForm({
      firstname: item.firstname,
      lastname: item.lastname,
      email: item.email,
      message: item.message || ''
    });
    setEditingId(item._id);
  };

  const handleDelete = async (id) => {
    try {
      await apiRequest(`/api/contacts/${id}`, 'DELETE', null, token);
      loadContacts();
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="page">
      <h2>Contacts</h2>
      {error && <p className="error">{error}</p>}

      {isAdmin && (
        <form onSubmit={handleSubmit} className="card">
          <h3>{editingId ? 'Edit Contact' : 'Add Contact'}</h3>
          <input placeholder="First Name" value={form.firstname}
            onChange={(e) => setForm({ ...form, firstname: e.target.value })} required />
          <input placeholder="Last Name" value={form.lastname}
            onChange={(e) => setForm({ ...form, lastname: e.target.value })} required />
          <input type="email" placeholder="Email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <textarea placeholder="Message" value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })} />
          <div className="btn-row">
            <button type="submit">{editingId ? 'Update' : 'Save'}</button>
            {editingId && (
              <button type="button" className="btn-secondary" onClick={() => {
                setEditingId(null); setForm(emptyContact);
              }}>Cancel</button>
            )}
          </div>
        </form>
      )}

      <div className="list">
        {contacts.map((c) => (
          <div key={c._id} className="card item-card">
            <h4>{c.firstname} {c.lastname}</h4>
            <p><strong>Email:</strong> {c.email}</p>
            {c.message && <p>{c.message}</p>}
            {isAdmin && (
              <div className="btn-row">
                <button onClick={() => handleEdit(c)}>Edit</button>
                <button className="btn-danger" onClick={() => handleDelete(c._id)}>Delete</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

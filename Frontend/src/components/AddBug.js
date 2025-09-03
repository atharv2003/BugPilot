import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api';

export default function AddBug() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    status: 'Open',
    assignedTo: '',
    createdBy: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.title.trim() || !form.description.trim() || !form.createdBy.trim()) {
      setError('title, description, and createdBy are required');
      return;
    }
    try {
      setSubmitting(true);
      await api.post('/bugs', {
        title: form.title.trim(),
        description: form.description.trim(),
        priority: form.priority,
        status: form.status,
        assignedTo: form.assignedTo.trim() || undefined,
        createdBy: form.createdBy.trim()
      });
      navigate('/bugs'); // go back to list
    } catch (err) {
      setError(err?.response?.data?.error || 'Failed to create bug');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <h2>Create Bug</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={onSubmit} style={{ maxWidth: 640, margin: '0 auto', textAlign: 'left' }}>
        <label>
          Title *
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={onChange}
            placeholder="Short summary"
            required
            style={{ width: '100%', padding: 8, marginTop: 4, marginBottom: 12 }}
          />
        </label>

        <label>
          Description * 
          <textarea
            name="description"
            value={form.description}
            onChange={onChange}
            placeholder="Steps to reproduce, expected/actual results…"
            rows={5}
            required
            style={{ width: '100%', padding: 8, marginTop: 4, marginBottom: 12 }}
          />
        </label>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <label>
            Priority
            <select name="priority" value={form.priority} onChange={onChange} style={{ width: '100%', padding: 8, marginTop: 4 }}>
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </label>

          <label>
            Status
            <select name="status" value={form.status} onChange={onChange} style={{ width: '100%', padding: 8, marginTop: 4 }}>
              <option>Open</option>
              <option>In Progress</option>
              <option>Closed</option>
            </select>
          </label>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 12 }}>
          <label>
            Assigned To
            <input
              type="text"
              name="assignedTo"
              value={form.assignedTo}
              onChange={onChange}
              placeholder="assignee username or email (optional)"
              style={{ width: '100%', padding: 8, marginTop: 4 }}
            />
          </label>

          <label>
            Created By *
            <input
              type="email"
              name="createdBy"
              value={form.createdBy}
              onChange={onChange}
              placeholder="your email"
              required
              style={{ width: '100%', padding: 8, marginTop: 4 }}
            />
          </label>
        </div>

        <div style={{ marginTop: 20 }}>
          <button className="btn" type="submit" disabled={submitting}>
            {submitting ? 'Creating…' : 'Create Bug'}
          </button>
          <button
            type="button"
            className="btn"
            style={{ marginLeft: 12, backgroundColor: '#6c757d' }}
            onClick={() => navigate('/bugs')}
            disabled={submitting}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import api from '../api';

const Dashboard = () => {
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBugs = async () => {
      try {
        const { data } = await api.get('/bugs');
        setBugs(data);
      } catch {
        setError('Failed to fetch bugs. Please try again later.');
      } finally {
        setLoading(false);
      }
    };
    fetchBugs();
  }, []);

  return (
    <div className="dashboard">
      <h1>Welcome to the Bug Tracker Dashboard</h1>

      {loading && <p>Loading bugs...</p>}
      {error && <p className="error">{error}</p>}

      {!loading && !error && (
        <table className="bug-table">
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Description</th>
              <th>Status</th>
              <th>Assigned To</th>
              <th>Priority</th>
            </tr>
          </thead>
          <tbody>
            {bugs.map((bug, index) => (
              <tr key={bug._id || index}>
                <td>{index + 1}</td>
                <td>{bug.title || '-'}</td>
                <td>{bug.description || '-'}</td>
                <td>{bug.status || 'Open'}</td>
                <td>{bug.assignedTo || '-'}</td>
                <td className={`priority-${(bug.priority || 'Medium').toLowerCase()}`}>
                  {bug.priority || 'Medium'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Dashboard;

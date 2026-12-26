import React, { useEffect, useState, useCallback } from 'react';
import api from '../api/axios';
import '../styles/AdminPages.css';

const AdminAssign = () => {
  const [tickets, setTickets] = useState([]);
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');

  const fetchData = useCallback(async () => {
    setLoading(true);
    const params = {};
    if (statusFilter) params.status = statusFilter;
    const [ticketsRes, agentsRes] = await Promise.all([
      api.get('/tickets', { params }),
      api.get('/users/agents'),
    ]);
    setTickets(ticketsRes.data);
    setAgents(agentsRes.data);
    setLoading(false);
  }, [statusFilter]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleAssign = async (ticketId, agentId) => {
    if (!agentId) return;
    await api.put(`/tickets/${ticketId}/assign`, { agentId });
    fetchData();
  };

  return (
    <div className="page-container">
      <h1>Assign Tickets to Agents</h1>
      <p className="page-subtitle">Pick an agent for each ticket. Assigning also moves the ticket to "In Progress" if it was Open.</p>

      <div className="filter-bar">
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option value="">All Statuses</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Resolved</option>
          <option>Closed</option>
        </select>
      </div>

      {loading ? (
        <p>Loading tickets...</p>
      ) : (
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Customer</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Assigned Agent</th>
              <th>Reassign</th>
            </tr>
          </thead>
          <tbody>
            {tickets.map((t) => (
              <tr key={t._id}>
                <td>{t.title}</td>
                <td>{t.customer?.name}</td>
                <td>{t.status}</td>
                <td>{t.priority}</td>
                <td>{t.assignedAgent?.name || 'Unassigned'}</td>
                <td>
                  <select
                    defaultValue=""
                    onChange={(e) => handleAssign(t._id, e.target.value)}
                  >
                    <option value="" disabled>Choose agent...</option>
                    {agents.map((a) => (
                      <option key={a._id} value={a._id}>{a.name}</option>
                    ))}
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminAssign;

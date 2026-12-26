import React, { useEffect, useState, useCallback } from 'react';
import api from '../api/axios';
import TicketCard from '../components/TicketCard';
import '../styles/TicketList.css';

// Generic ticket list page used for "My Tickets" (customer), "All Tickets" (admin),
// and can also be reused for agent's assigned tickets via the `forceAssignedOnly` prop.
const TicketList = ({ title = 'Tickets' }) => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    priority: '',
    category: '',
    fromDate: '',
    toDate: '',
  });

  const fetchTickets = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      Object.entries(filters).forEach(([key, value]) => {
        if (value) params[key] = value;
      });
      const { data } = await api.get('/tickets', { params });
      setTickets(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchTickets();
  }, [fetchTickets]);

  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const clearFilters = () => {
    setFilters({ search: '', status: '', priority: '', category: '', fromDate: '', toDate: '' });
  };

  return (
    <div className="page-container">
      <h1>{title}</h1>

      <div className="filter-bar">
        <input
          type="text"
          name="search"
          placeholder="Search by title or description..."
          value={filters.search}
          onChange={handleChange}
        />

        <select name="status" value={filters.status} onChange={handleChange}>
          <option value="">All Statuses</option>
          <option>Open</option>
          <option>In Progress</option>
          <option>Resolved</option>
          <option>Closed</option>
        </select>

        <select name="priority" value={filters.priority} onChange={handleChange}>
          <option value="">All Priorities</option>
          <option>Low</option>
          <option>Medium</option>
          <option>High</option>
          <option>Urgent</option>
        </select>

        <select name="category" value={filters.category} onChange={handleChange}>
          <option value="">All Categories</option>
          <option>Technical</option>
          <option>Billing</option>
          <option>Account</option>
          <option>General</option>
          <option>Other</option>
        </select>

        <label className="date-label">
          From
          <input type="date" name="fromDate" value={filters.fromDate} onChange={handleChange} />
        </label>
        <label className="date-label">
          To
          <input type="date" name="toDate" value={filters.toDate} onChange={handleChange} />
        </label>

        <button className="btn-secondary" onClick={clearFilters}>Clear</button>
      </div>

      {loading ? (
        <p>Loading tickets...</p>
      ) : tickets.length === 0 ? (
        <p>No tickets found.</p>
      ) : (
        <div className="ticket-list">
          {tickets.map((ticket) => (
            <TicketCard key={ticket._id} ticket={ticket} />
          ))}
        </div>
      )}
    </div>
  );
};

export default TicketList;

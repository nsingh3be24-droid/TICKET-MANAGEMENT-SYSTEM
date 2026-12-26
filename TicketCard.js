import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/TicketCard.css';

const statusColors = {
  Open: '#2563eb',
  'In Progress': '#d97706',
  Resolved: '#16a34a',
  Closed: '#6b7280',
};

const priorityColors = {
  Low: '#16a34a',
  Medium: '#2563eb',
  High: '#d97706',
  Urgent: '#dc2626',
};

const TicketCard = ({ ticket }) => {
  return (
    <Link to={`/tickets/${ticket._id}`} className="ticket-card">
      <div className="ticket-card-header">
        <h3>{ticket.title}</h3>
        <span className="badge" style={{ backgroundColor: statusColors[ticket.status] }}>
          {ticket.status}
        </span>
      </div>
      <p className="ticket-card-desc">{ticket.description.slice(0, 100)}{ticket.description.length > 100 ? '...' : ''}</p>
      <div className="ticket-card-meta">
        <span className="badge-outline">{ticket.category}</span>
        <span className="badge" style={{ backgroundColor: priorityColors[ticket.priority] }}>
          {ticket.priority}
        </span>
        <span>Customer: {ticket.customer?.name || 'N/A'}</span>
        <span>Agent: {ticket.assignedAgent?.name || 'Unassigned'}</span>
        <span>{new Date(ticket.createdAt).toLocaleDateString()}</span>
      </div>
    </Link>
  );
};

export default TicketCard;

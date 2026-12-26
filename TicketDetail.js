import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';
import '../styles/TicketDetail.css';

const TicketDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const [ticket, setTicket] = useState(null);
  const [comments, setComments] = useState([]);
  const [newComment, setNewComment] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [ticketRes, commentsRes] = await Promise.all([
        api.get(`/tickets/${id}`),
        api.get(`/tickets/${id}/comments`),
      ]);
      setTicket(ticketRes.data);
      setComments(commentsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load ticket');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    try {
      const { data } = await api.post(`/tickets/${id}/comments`, { message: newComment });
      setComments([...comments, data]);
      setNewComment('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add comment');
    }
  };

  const handleStatusChange = async (e) => {
    try {
      const { data } = await api.put(`/tickets/${id}/status`, { status: e.target.value });
      setTicket(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update status');
    }
  };

  if (loading) return <p className="page-container">Loading ticket...</p>;
  if (error && !ticket) return <p className="page-container auth-error">{error}</p>;
  if (!ticket) return null;

  const canChangeStatus = user.role === 'admin' || (user.role === 'agent' && ticket.assignedAgent?._id === user._id);

  return (
    <div className="page-container">
      <div className="ticket-detail-card">
        <div className="ticket-detail-header">
          <h1>{ticket.title}</h1>
          <span className="badge">{ticket.status}</span>
        </div>

        <p className="ticket-detail-desc">{ticket.description}</p>

        <div className="ticket-detail-meta">
          <span><strong>Category:</strong> {ticket.category}</span>
          <span><strong>Priority:</strong> {ticket.priority}</span>
          <span><strong>Customer:</strong> {ticket.customer?.name}</span>
          <span><strong>Agent:</strong> {ticket.assignedAgent?.name || 'Unassigned'}</span>
          <span><strong>Created:</strong> {new Date(ticket.createdAt).toLocaleString()}</span>
        </div>

        {canChangeStatus && (
          <div className="status-changer">
            <label>Update Status: </label>
            <select value={ticket.status} onChange={handleStatusChange}>
              <option>Open</option>
              <option>In Progress</option>
              <option>Resolved</option>
              <option>Closed</option>
            </select>
          </div>
        )}
      </div>

      <div className="comments-section">
        <h2>Comments / Replies</h2>

        {comments.length === 0 && <p>No comments yet. Be the first to reply.</p>}

        <div className="comments-list">
          {comments.map((c) => (
            <div key={c._id} className="comment-item">
              <div className="comment-author">
                {c.author?.name} <em>({c.author?.role})</em>
              </div>
              <div className="comment-message">{c.message}</div>
              <div className="comment-time">{new Date(c.createdAt).toLocaleString()}</div>
            </div>
          ))}
        </div>

        <form className="comment-form" onSubmit={handleAddComment}>
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Write a reply..."
            rows={3}
          />
          <button type="submit" className="btn-primary">Send Reply</button>
        </form>
      </div>
    </div>
  );
};

export default TicketDetail;

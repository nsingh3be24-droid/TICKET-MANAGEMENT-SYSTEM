import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">🎫 Ticket System</Link>

      {user && (
        <div className="navbar-links">
          <Link to="/dashboard">Dashboard</Link>
          <Link to="/tickets">Tickets</Link>

          {user.role === 'customer' && <Link to="/tickets/new">New Ticket</Link>}
          {user.role === 'agent' && <Link to="/my-tickets">Assigned to Me</Link>}
          {user.role === 'admin' && <Link to="/admin/users">Users</Link>}
          {user.role === 'admin' && <Link to="/admin/assign">Assign</Link>}

          <span className="navbar-user">
            {user.name} <em>({user.role})</em>
          </span>
          <button className="btn-logout" onClick={handleLogout}>Logout</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

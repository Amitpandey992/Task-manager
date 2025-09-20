import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return (
      <nav style={{ 
        background: '#007bff', 
        padding: '1rem 0',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <div className="container">
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center' 
          }}>
            <Link to="/" style={{ 
              color: 'white', 
              textDecoration: 'none', 
              fontSize: '1.5rem', 
              fontWeight: 'bold' 
            }}>
              Task Manager
            </Link>
            <div>
              <Link to="/login" style={{ 
                color: 'white', 
                textDecoration: 'none', 
                marginRight: '1rem' 
              }}>
                Login
              </Link>
              <Link to="/register" style={{ 
                color: 'white', 
                textDecoration: 'none' 
              }}>
                Register
              </Link>
            </div>
          </div>
        </div>
      </nav>
    );
  }

  return (
    <nav style={{ 
      background: '#007bff', 
      padding: '1rem 0',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      <div className="container">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center' 
        }}>
          <Link to="/" style={{ 
            color: 'white', 
            textDecoration: 'none', 
            fontSize: '1.5rem', 
            fontWeight: 'bold' 
          }}>
            Task Manager
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ color: 'white' }}>
              Welcome, {user.username}
            </span>
            {user.role === 'admin' && (
              <Link to="/users" style={{ 
                color: 'white', 
                textDecoration: 'none' 
              }}>
                Manage Users
              </Link>
            )}
            <button 
              onClick={handleLogout}
              className="btn"
              style={{ 
                background: 'rgba(255,255,255,0.2)', 
                color: 'white',
                border: '1px solid rgba(255,255,255,0.3)'
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

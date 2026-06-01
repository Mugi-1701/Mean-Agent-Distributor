import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    try { localStorage.removeItem('token'); } catch (e) {}
    navigate('/login');
  };

  return (
    <header className="nav-bar">
      <div className="nav-left">
        <div className="logo">AD</div>
        <div className="app-title">Agent Distributor</div>
      </div>

      <div className="nav-center">
        <NavLink to="/dashboard" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Dashboard</NavLink>
        <NavLink to="/agents" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Agents</NavLink>
        <NavLink to="/upload" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Upload</NavLink>
      </div>

      <div className="nav-right">
        <button className="logout" onClick={handleLogout}>Logout</button>
      </div>
    </header>
  );
};

export default Navbar;

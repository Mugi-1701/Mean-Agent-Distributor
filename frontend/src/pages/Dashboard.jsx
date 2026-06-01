import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Navbar from '../components/Navbar';
import StatCard from '../components/StatCard';
import '../styles/Dashboard.css';

const Dashboard = () => {
  const [agentsCount, setAgentsCount] = useState(0);
  const [tasksCount, setTasksCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const fetchStats = useCallback(async () => {
    setLoading(true);
    try {
      const agentsRes = await api.get('/agents');
      const agents = agentsRes.data && agentsRes.data.agents ? agentsRes.data.agents : [];
      setAgentsCount(Array.isArray(agents) ? agents.length : 0);

      const distRes = await api.get('/distributions');
      const distributions = Array.isArray(distRes.data) ? distRes.data : (distRes.data || []);
      const totalTasks = distributions.reduce((sum, g) => sum + (g.tasks ? g.tasks.length : 0), 0);
      setTasksCount(totalTasks);
    } catch (err) {
      console.error('Dashboard fetch error', err);
      if (err?.response?.status === 401) navigate('/login');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    fetchStats();

    const handleRefresh = () => {
      fetchStats();
    };
    window.addEventListener('distributionsUpdated', handleRefresh);
    return () => window.removeEventListener('distributionsUpdated', handleRefresh);
  }, [fetchStats]);

  return (
    <div className="page-container">
      <Navbar />
      <main>
        <h2>Dashboard</h2>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <div className="stats-grid">
              <StatCard title="Total Agents" value={agentsCount} icon={'👥'} />
              <StatCard title="Total Distributed Tasks" value={tasksCount} icon={'📋'} />
            </div>

            <div className="recent-card" style={{marginTop:20,background:'var(--card)',padding:18,borderRadius:16,border:'1px solid var(--border)'}}>
              <h3 style={{margin:'0 0 10px'}}>Recent Activity</h3>
              <div style={{color:'var(--muted)'}}>No recent activity</div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default Dashboard;

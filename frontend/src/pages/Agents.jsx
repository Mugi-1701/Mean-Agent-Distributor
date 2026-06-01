import React, { useEffect, useState, useMemo } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import ConfirmModal from '../components/ConfirmModal';
import '../styles/Agents.css';

const Agents = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [search, setSearch] = useState('');
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedAgent, setSelectedAgent] = useState(null);

  const fetchAgents = async () => {
    setLoading(true);
    try {
      const res = await api.get('/agents');
      setAgents(res.data && res.data.agents ? res.data.agents : []);
    } catch (err) {
      console.error('Fetch agents error', err);
      setErrorMessage(err?.response?.data?.message || 'Failed to load agents');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAgents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    try {
      const payload = { name, email, mobile, password };
      await api.post('/agents', payload);
      setName(''); setEmail(''); setMobile(''); setPassword('');
      fetchAgents();
      setSuccessMessage('Agent created successfully');
    } catch (err) {
      console.error('Create agent error', err);
      setErrorMessage(err?.response?.data?.message || 'Failed to create agent');
      setSuccessMessage('');
    }
  };

  const handleDeleteClick = (agent) => {
    setSelectedAgent(agent);
    setShowDeleteModal(true);
  };

  const handleDeleteAgent = async () => {
    if (!selectedAgent?._id) return;
    try {
      await api.delete(`/agents/${selectedAgent._id}`);
      setAgents((prev) => prev.filter((agent) => agent._id !== selectedAgent._id));
      await fetchAgents();
      setShowDeleteModal(false);
      setSelectedAgent(null);
      setSuccessMessage('Agent deleted successfully');
    } catch (error) {
      console.error('Delete failed:', error);
      setErrorMessage(
        error.response?.data?.message || 'Failed to delete agent'
      );
    }
  };

  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setSelectedAgent(null);
  };

  const filteredAgents = useMemo(() => {
    const q = (search || '').trim().toLowerCase();
    if (!q) return agents;
    return agents.filter(a =>
      (a.name || '').toLowerCase().includes(q) ||
      (a.email || '').toLowerCase().includes(q) ||
      (a.mobile || '').toLowerCase().includes(q)
    );
  }, [agents, search]);

  return (
    <div className="page-container">
      <Navbar />
      <main>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
          <h2 style={{margin:0}}>Agents</h2>
        </div>

        <div className="agents-grid">
          {/* LEFT: Create Agent */}
          <section className="agent-card">
            <div className="card-header">
              <div className="card-icon">👤</div>
              <div>
                <div className="card-title">Create Agent</div>
                <div className="card-sub">Add a new distribution agent</div>
              </div>
            </div>

            <form className="agent-form" onSubmit={handleSubmit}>
              {errorMessage && <div className="error" style={{marginBottom:12}}>{errorMessage}</div>}
              {successMessage && <div className="info" style={{marginBottom:12}}>{successMessage}</div>}

              <label className="field-label">Name</label>
              <input placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required />

              <label className="field-label">Email</label>
              <input placeholder="email@domain.com" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />

              <label className="field-label">Mobile</label>
              <input placeholder="e.g. 9876543210" value={mobile} onChange={(e) => setMobile(e.target.value)} required />

              <label className="field-label">Password</label>
              <input
                placeholder="Enter password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              

              <button type="submit" className="create-btn">Create Agent</button>
            </form>
          </section>

          {/* RIGHT: All Agents */}
          <section className="list-card">
            <div className="list-header">
              <div>
                <div className="list-title">All Agents</div>
                <div className="badge">{agents.length}</div>
              </div>

              <div className="list-actions">
                <input className="search-input" placeholder="Search agents..." value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
            </div>

            <div className="list-body">
              {loading ? (
                <div style={{padding:20,color:'var(--muted)'}}>Loading...</div>
              ) : filteredAgents.length === 0 ? (
                <div style={{padding:20,color:'var(--muted)'}}>No agents found</div>
              ) : (
                <table className="agents-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Mobile</th>
                      <th style={{width:80}}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredAgents.map((a, idx) => (
                      <tr key={a._id} className={idx % 2 === 0 ? 'even' : 'odd'}>
                        <td>{a.name}</td>
                        <td>{a.email}</td>
                        <td>{a.mobile}</td>
                        <td>
                          <button className="action-btn" title="Delete agent" onClick={() => handleDeleteClick(a)}>
                            🗑️
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </section>
        </div>
      </main>
      <ConfirmModal
        isOpen={showDeleteModal}
        title="Delete Agent"
        message="Are you sure you want to delete this agent?"
        agentName={selectedAgent?.name}
        onConfirm={handleDeleteAgent}
        onCancel={handleCancelDelete}
      />
    </div>
  );
};

export default Agents;

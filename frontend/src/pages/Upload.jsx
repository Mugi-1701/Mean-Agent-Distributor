import React, { useState, useRef, useEffect } from 'react';
import api from '../services/api';
import Navbar from '../components/Navbar';
import ClientDetailsModal from '../components/ClientDetailsModal';
import '../styles/Upload.css';

const Upload = () => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [distributions, setDistributions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [distLoading, setDistLoading] = useState(false);
  const [distError, setDistError] = useState('');
  const [drag, setDrag] = useState(false);
  const [selectedClient, setSelectedClient] = useState(null);
  const [showClientModal, setShowClientModal] = useState(false);
  const fileRef = useRef();

  const fetchDistributions = async () => {
    setDistLoading(true);
    setDistError('');
    try {
      const distRes = await api.get('/distributions');
      const data = Array.isArray(distRes.data) ? distRes.data : (distRes.data || []);
      setDistributions(data);
    } catch (err) {
      console.error('Fetch distributions error', err);
      setDistError(err?.response?.data?.message || 'Failed to load distributions');
    } finally {
      setDistLoading(false);
    }
  };

  useEffect(() => {
    fetchDistributions();
  }, []);

  const handleFile = (f) => {
    setFile(f);
    setMessage('');
  };

  const handleFileChange = (e) => {
    handleFile(e.target.files[0]);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDrag(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleUpload = async (e) => {
    e?.preventDefault();
    setMessage('');
    if (!file) return setMessage('Please select a file');
    const form = new FormData();
    form.append('file', file);
    setLoading(true);
    try {
      const res = await api.post('/upload', form, { headers: { 'Content-Type': 'multipart/form-data' } });
      if (res.data && res.data.success) {
        setMessage(`Uploaded: ${res.data.tasksCreated} tasks created`);
        await fetchDistributions();
        window.dispatchEvent(new Event('distributionsUpdated'));
      } else {
        setMessage(res.data?.message || 'Upload completed');
      }
    } catch (err) {
      console.error('Upload error', err);
      const msg = err?.response?.data?.message || 'Upload failed';
      setMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="page-container">
      <Navbar />
      <main>
        <h2>Upload Leads</h2>
        <div className="upload-card">
          <div
            className={`upload-area ${drag ? 'drag' : ''}`}
            onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
            onDragLeave={() => setDrag(false)}
            onDrop={handleDrop}
            onClick={() => fileRef.current && fileRef.current.click()}
          >
            <input ref={fileRef} type="file" accept=".csv,.xls,.xlsx" onChange={handleFileChange} />
            <div style={{textAlign:'center'}}>
              <div style={{fontSize:18,fontWeight:700,color:'var(--text)'}}>Drag & Drop your file or click to select</div>
              <div style={{color:'var(--muted)',marginTop:6}}>{file ? file.name : 'CSV, XLS, XLSX'}</div>
            </div>
          </div>
          <div style={{marginTop:12,display:'flex',gap:8}}>
            <button className="upload-btn" onClick={handleUpload} disabled={loading}>{loading ? 'Uploading...' : 'Upload'}</button>
            <button className="upload-btn" onClick={() => { setFile(null); setDistributions([]); setMessage(''); }}>Clear</button>
          </div>

          {message && <div className="info" style={{marginTop:12}}>{message}</div>}
        </div>

        {/* Distribution Results Section */}
        <section className="distribution-results" style={{marginTop:18}}>
          <h3 style={{margin:0, marginBottom:12}}>Distribution Results</h3>
          {distLoading ? (
            <div className="empty" style={{color:'var(--muted)',padding:18,background:'transparent',borderRadius:12}}>Loading distributions...</div>
          ) : distError ? (
            <div className="error" style={{marginTop:12}}>{distError}</div>
          ) : distributions.length === 0 ? (
            <div className="empty" style={{color:'var(--muted)',padding:18,background:'transparent',borderRadius:12}}>No distributions available</div>
          ) : (
            <div className="distributions">
              {distributions.map((g, idx) => (
                <div key={g.agentName || idx} className="agent-card">
                  <div className="agent-card-header">
                    <div className="agent-name">Agent: {g.agentName || 'Unassigned'}</div>
                    <div className="task-count">{(g.tasks && g.tasks.length) || 0} Tasks</div>
                  </div>

                  <div className="task-list">
                    {Array.isArray(g.tasks) && g.tasks.length > 0 ? (
                      <ul className="task-items">
                        {g.tasks.map((t, i) => (
                          <li
                            className="task-item clickable"
                            key={t._id || `${g.agentName}-${i}`}
                            onClick={() => {
                              setSelectedClient({
                                ...t,
                                assignedAgentName: g.agentName || 'Unassigned'
                              });
                              setShowClientModal(true);
                            }}
                          >
                            {t.firstName}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="empty" style={{color:'var(--muted)'}}>No tasks for this agent</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
      <ClientDetailsModal
        isOpen={showClientModal}
        client={selectedClient}
        onClose={() => {
          setShowClientModal(false);
          setSelectedClient(null);
        }}
      />
    </div>
  );
};

export default Upload;

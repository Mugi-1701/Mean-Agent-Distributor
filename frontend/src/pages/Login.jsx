import React, { useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import '../styles/Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/auth/login', { email, password });
      if (data && data.token) {
        localStorage.setItem('token', data.token);
        navigate('/dashboard');
      } else {
        setError('Invalid server response');
      }
    } catch (err) {
      const msg = err?.response?.data?.message || err.message || 'Login failed';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{minHeight:'100vh',display:'flex',alignItems:'center',justifyContent:'center'}}>
      <div className="agent-login-card" style={{width:420,background:'linear-gradient(180deg, rgba(255,255,255,0.02), transparent)',borderRadius:'16px',padding:28,boxShadow:'0 12px 40px rgba(2,6,23,0.6)',border:'1px solid var(--border)'}}>
        <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:8}}>
          <div className="logo" style={{width:44,height:44,borderRadius:10,display:'flex',alignItems:'center',justifyContent:'center',background:'linear-gradient(135deg,var(--primary),#60a5fa)',color:'#fff',fontWeight:700}}>AD</div>
          <div>
            <div style={{fontSize:18,fontWeight:700,color:'var(--text)'}}>Agent Distributor</div>
            <div style={{fontSize:13,color:'var(--muted)'}}>Sign in to continue</div>
          </div>
        </div>

        {error && <div className="error" style={{marginBottom:12}}>{error}</div>}

        <form onSubmit={handleSubmit}>
          <label style={{display:'block',marginBottom:10,color:'var(--muted)',fontSize:13}}>Email</label>
          <input type="email" placeholder="Enter your email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{width:'100%',padding:12,background:'#334155',border:'1px solid rgba(255,255,255,0.04)',borderRadius:10,color:'var(--text)',marginBottom:12}} />

          <label style={{display:'block',marginBottom:10,color:'var(--muted)',fontSize:13}}>Password</label>
          <div style={{position:'relative'}}>
            <input
              type={showPassword ? 'text' : 'password'}
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{width:'100%',padding:12,background:'#334155',border:'1px solid rgba(255,255,255,0.04)',borderRadius:10,color:'var(--text)',marginBottom:16}}
            />
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((prev) => !prev)}
              style={{position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',background:'transparent',border:'none',color:'var(--muted)',cursor:'pointer',padding:0}}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <button type="submit" disabled={loading} style={{width:'100%',padding:12,background:'linear-gradient(90deg,var(--primary),#60a5fa)',border:'none',borderRadius:12,color:'#fff',fontWeight:700,cursor:'pointer'}}>{loading ? 'Signing in...' : 'Sign In'}</button>
        </form>
      </div>
    </div>
  );
};

export default Login;

'use client';

import { useState, useContext } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AuthContext } from '@/context/AuthContext';
import { motion } from 'framer-motion';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      router.push('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-bg-blob1" style={{ background: 'rgba(228, 228, 231, 0.1)' }}></div>
      <div className="auth-bg-blob2" style={{ background: 'rgba(228, 228, 231, 0.05)' }}></div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className="auth-card premium-glass"
      >
        <div className="auth-header">
          <div className="auth-logo" style={{ background: 'linear-gradient(135deg, #e4e4e7, #71717a)', boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }}>TM</div>
          <h2 style={{ fontSize: '28px', letterSpacing: '-0.02em', marginBottom: '8px' }}>Welcome Back</h2>
          <p>Sign in to continue to TaskMaster</p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="form-input" placeholder="name@company.com" required />
          </div>
          <div className="form-group" style={{ marginBottom: '24px' }}>
            <label className="form-label">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="form-input" placeholder="••••••••" required />
          </div>
          <motion.button whileHover={{ scale: 0.98 }} whileTap={{ scale: 0.95 }} type="submit" className="btn-primary">
            Sign In
          </motion.button>
        </form>

        <div className="auth-footer">
          Don&apos;t have an account? <Link href="/register" className="auth-link">Create one</Link>
        </div>
      </motion.div>
    </div>
  );
}

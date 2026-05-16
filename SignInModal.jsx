import React, { useState, useEffect } from 'react';
import { FaTimes, FaGoogle, FaGithub, FaEnvelope, FaLock, FaUser } from 'react-icons/fa';
import './SignInModal.css';

const SignInModal = ({ isOpen, onClose, onSignIn }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Reset fields when mode changes
  useEffect(() => {
    if (isLogin) setName('');
  }, [isLogin]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', { isLogin, name, email });
    
    const userData = { 
      name: isLogin ? (name || 'Sattwik User') : name, 
      email: email || 'user@example.com' 
    };
    
    onSignIn(userData);
    onClose();
  };

  const handleSocialSignIn = (provider) => {
    console.log(`Signing in with ${provider}`);
    onSignIn({ 
      name: `${provider} User`, 
      email: `${provider.toLowerCase()}@example.com` 
    });
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-card animate-fade-in" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose} aria-label="Close modal">
          <FaTimes />
        </button>
        
        <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-lg)' }}>
          <h2 className="text-gradient" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p style={{ color: 'var(--color-text-secondary)' }}>
            {isLogin ? 'Login to your Sattwik.JOBS account' : 'Join the #1 platform for tech careers'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-md">
          {!isLogin && (
            <div className="input-group">
              <FaUser className="input-icon" />
              <input 
                type="text" 
                placeholder="Full Name" 
                required 
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="name"
              />
            </div>
          )}

          <div className="input-group">
            <FaEnvelope className="input-icon" />
            <input 
              type="email" 
              placeholder="Email Address" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
          </div>
          
          <div className="input-group">
            <FaLock className="input-icon" />
            <input 
              type="password" 
              placeholder="Password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={isLogin ? "current-password" : "new-password"}
            />
          </div>

          {isLogin && (
            <div className="flex justify-between" style={{ fontSize: '0.85rem', marginTop: 'calc(-1 * var(--spacing-sm))' }}>
              <label className="flex items-center gap-sm" style={{ cursor: 'pointer', color: 'var(--color-text-secondary)' }}>
                <input type="checkbox" /> Remember me
              </label>
              <a href="#" style={{ color: 'var(--color-accent-primary)', textDecoration: 'none' }}>Forgot Password?</a>
            </div>
          )}

          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.85rem', fontSize: '1rem', marginTop: 'var(--spacing-sm)' }}>
            {isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="divider"><span>OR CONTINUE WITH</span></div>

        <div className="social-login flex gap-md">
          <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => handleSocialSignIn('Google')}>
            <FaGoogle style={{ color: '#ea4335' }} /> Google
          </button>
          <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => handleSocialSignIn('GitHub')}>
            <FaGithub /> GitHub
          </button>
        </div>

        <p style={{ textAlign: 'center', marginTop: 'var(--spacing-lg)', fontSize: '0.95rem', color: 'var(--color-text-secondary)' }}>
          {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
          <button 
            type="button"
            onClick={() => setIsLogin(!isLogin)} 
            style={{ color: 'var(--color-accent-primary)', fontWeight: 'bold', border: 'none', background: 'none', padding: 0, cursor: 'pointer', fontSize: 'inherit' }}
          >
            {isLogin ? 'Sign Up' : 'Sign In'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignInModal;

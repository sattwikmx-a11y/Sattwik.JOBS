import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaBriefcase, FaGraduationCap, FaCode, FaBuilding, FaBars, FaTimes, FaUserCircle, FaSignOutAlt } from 'react-icons/fa';
import SignInModal from './SignInModal';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [user, setUser] = useState(null);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Jobs', path: '/jobs', icon: <FaBriefcase /> },
    { name: 'Prep Hub', path: '/prep', icon: <FaGraduationCap /> },
    { name: 'DSA Sheets', path: '/dsa', icon: <FaCode /> },
    { name: 'Companies', path: '/companies', icon: <FaBuilding /> },
  ];

  const handleSignIn = (userData) => {
    console.log('User signed in:', userData);
    setUser(userData);
    setIsModalOpen(false);
  };

  const handleSignOut = () => {
    setUser(null);
  };

  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <Link to="/" className="navbar-logo" aria-label="Sattwik JOBS Home">
          <span className="text-gradient">Sattwik.</span>JOBS
        </Link>
        
        <div className="menu-icon" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <FaTimes /> : <FaBars />}
        </div>

        <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
          {navLinks.map((link, index) => (
            <li key={index} className="nav-item">
              <Link 
                to={link.path} 
                className={location.pathname === link.path ? 'nav-links active' : 'nav-links'}
              >
                {link.icon && <span className="nav-icon">{link.icon}</span>}
                {link.name}
              </Link>
            </li>
          ))}
          <li className="nav-item">
            {user ? (
              <div className="user-profile flex items-center gap-sm">
                <FaUserCircle style={{ fontSize: '1.5rem', color: 'var(--color-accent-primary)' }} />
                <span style={{ fontWeight: 600 }}>{user.name.split(' ')[0]}</span>
                <button 
                  className="social-icon" 
                  style={{ width: '30px', height: '30px', fontSize: '0.8rem', marginLeft: '0.5rem' }}
                  onClick={handleSignOut}
                  title="Sign Out"
                >
                  <FaSignOutAlt />
                </button>
              </div>
            ) : (
              <button 
                className="btn btn-primary nav-btn" 
                onClick={() => {
                  console.log('Opening modal');
                  setIsModalOpen(true);
                }}
              >
                Sign In
              </button>
            )}
          </li>
        </ul>
      </div>

      <SignInModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSignIn={handleSignIn}
      />
    </nav>
  );
};

export default Navbar;

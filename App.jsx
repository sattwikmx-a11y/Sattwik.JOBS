import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import JobPortal from './pages/JobPortal';
import PreparationHub from './pages/PreparationHub';
import DsaPrep from './pages/DsaPrep';
import CompanyHiring from './pages/CompanyHiring';
import Contact from './pages/Contact';
import './index.css';

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/jobs" element={<JobPortal />} />
            <Route path="/prep" element={<PreparationHub />} />
            <Route path="/dsa" element={<DsaPrep />} />
            <Route path="/companies" element={<CompanyHiring />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

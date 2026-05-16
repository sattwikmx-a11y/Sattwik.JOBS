import React, { useState } from 'react';
import CompanyCard from '../components/CompanyCard';
import { companiesData } from '../data/mockData';
import { FaSearch, FaChevronLeft, FaHistory, FaLightbulb, FaClipboardList } from 'react-icons/fa';

const CompanyHiring = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCompany, setSelectedCompany] = useState(null);

  const filteredCompanies = companiesData.filter(company => 
    company.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    company.industry.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCompanyClick = (company) => {
    setSelectedCompany(company);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownload = () => {
    alert(`Generating Preparation PDF for ${selectedCompany.name}... Your download will start shortly.`);
  };

  if (selectedCompany) {
    return (
      <div className="container section animate-fade-in">
        <button 
          className="btn btn-secondary" 
          onClick={() => setSelectedCompany(null)}
          style={{ marginBottom: 'var(--spacing-lg)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <FaChevronLeft /> Back to Companies
        </button>

        <div className="glass-card flex items-center gap-xl" style={{ marginBottom: 'var(--spacing-xl)', borderLeft: '4px solid var(--color-accent-primary)' }}>
          <div style={{ width: '100px', height: '100px', borderRadius: '50%', background: 'var(--color-bg-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 'bold', border: '2px solid var(--color-border)' }}>
            {selectedCompany.name.charAt(0)}
          </div>
          <div>
            <h1>{selectedCompany.name} Interview Guide</h1>
            <p style={{ margin: 0 }}>{selectedCompany.description}</p>
          </div>
        </div>

        <div className="grid grid-cols-2" style={{ gridTemplateColumns: '1.5fr 1fr' }}>
          {/* Detailed Rounds */}
          <div className="glass-card">
            <h2 style={{ marginBottom: 'var(--spacing-lg)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaClipboardList /> Interview Process Breakdown
            </h2>
            <div className="flex flex-col gap-lg">
              {selectedCompany.rounds.map((round, idx) => (
                <div key={idx} style={{ position: 'relative', paddingLeft: '2rem', borderLeft: '2px solid var(--color-border)' }}>
                  <div style={{ position: 'absolute', left: '-11px', top: '0', width: '20px', height: '20px', borderRadius: '50%', background: 'var(--color-accent-primary)', border: '4px solid var(--color-bg-primary)' }}></div>
                  <h4 style={{ color: 'var(--color-accent-primary)', marginBottom: '0.5rem' }}>Round {idx + 1}: {round}</h4>
                  <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                    Focuses on your core {round.toLowerCase().includes('dsa') ? 'technical and algorithmic' : 'behavioral and cultural'} skills. 
                    Expect {round.toLowerCase().includes('dsa') ? 'medium to hard LeetCode questions' : 'situation-based questions following the STAR method'}.
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-lg">
            {/* Top Topics */}
            <div className="glass-card">
              <h3 style={{ marginBottom: 'var(--spacing-md)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FaHistory /> Frequently Asked Topics
              </h3>
              <div className="flex flex-col gap-sm">
                {['Dynamic Programming', 'System Design', 'Graphs & Trees', 'Object Oriented Programming'].map((topic, i) => (
                  <div key={i} className="flex justify-between items-center" style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--border-radius-sm)', fontSize: '0.9rem' }}>
                    <span>{topic}</span>
                    <span style={{ color: 'var(--color-accent-primary)', fontWeight: 'bold' }}>High</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Preparation Strategy */}
            <div className="glass-card" style={{ background: 'rgba(59, 130, 246, 0.1)', borderColor: 'rgba(59, 130, 246, 0.3)' }}>
              <h3 style={{ marginBottom: 'var(--spacing-sm)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FaLightbulb style={{ color: 'var(--color-warning)' }} /> Expert Advice
              </h3>
              <p style={{ fontSize: '0.85rem', margin: 0, color: 'var(--color-text-primary)' }}>
                For {selectedCompany.name}, make sure to study their core values. For Google, focus on "Googlyness"; for Amazon, master the 16 Leadership Principles. Practice writing code on a whiteboard!
              </p>
              <button className="btn btn-primary" style={{ marginTop: '1rem', width: '100%', padding: '0.5rem' }} onClick={handleDownload}>Download Preparation PDF</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container section animate-fade-in">
      <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
        <h1>Company <span className="text-gradient">Hiring Processes</span></h1>
        <p>Understand the interview patterns and preparation strategies for top companies.</p>
      </div>

      <div className="glass-card flex items-center" style={{ marginBottom: 'var(--spacing-xl)', maxWidth: '600px', margin: '0 auto var(--spacing-xl) auto' }}>
        <FaSearch style={{ marginLeft: '15px', color: 'var(--color-text-secondary)' }} />
        <input 
          type="text" 
          placeholder="Search companies (e.g. Google, Amazon)..." 
          style={{ flex: 1, padding: '1rem', border: 'none', background: 'transparent', color: 'var(--color-text-primary)', outline: 'none', fontSize: '1rem' }}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-3">
        {filteredCompanies.length > 0 ? (
          filteredCompanies.map((company, idx) => (
            <CompanyCard key={idx} company={company} onClick={handleCompanyClick} />
          ))
        ) : (
          <div style={{ gridColumn: 'span 3', textAlign: 'center', padding: 'var(--spacing-xl)' }}>
            <h3>No companies found matching "{searchTerm}"</h3>
            <button className="btn btn-outline" onClick={() => setSearchTerm('')}>Clear Search</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CompanyHiring;

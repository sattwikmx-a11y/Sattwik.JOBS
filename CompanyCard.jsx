import React from 'react';
import { FaUsers, FaGlobe, FaChevronRight } from 'react-icons/fa';

const CompanyCard = ({ company, onClick }) => {
  return (
    <div 
      className="glass-card flex flex-col gap-md clickable" 
      style={{ textAlign: 'center', transition: 'all 0.3s ease', cursor: 'pointer' }}
      onClick={() => onClick && onClick(company)}
    >
      <div style={{ 
        width: '80px', 
        height: '80px', 
        borderRadius: '50%', 
        background: 'var(--color-bg-secondary)', 
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '2rem',
        fontWeight: 'bold',
        color: 'var(--color-text-primary)',
        border: '2px solid var(--color-border)',
        boxShadow: 'var(--shadow-md)'
      }}>
        {company.name.charAt(0)}
      </div>
      
      <h3 style={{ margin: '0' }}>{company.name}</h3>
      <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-secondary)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {company.description}
      </p>
      
      <div className="flex justify-center gap-md" style={{ color: 'var(--color-text-secondary)', fontSize: '0.85rem', margin: 'var(--spacing-sm) 0' }}>
        <div className="flex items-center gap-sm" title="Employees"><FaUsers /> {company.employees}</div>
        <div className="flex items-center gap-sm" title="Industry"><FaGlobe /> {company.industry}</div>
      </div>
      
      <div style={{ marginTop: 'auto', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--spacing-md)' }}>
        <h4 style={{ fontSize: '0.9rem', marginBottom: 'var(--spacing-sm)', color: 'var(--color-text-primary)' }}>Hiring Process</h4>
        <div className="flex justify-center gap-sm" style={{ flexWrap: 'wrap' }}>
          {company.rounds.map((round, index) => (
            <React.Fragment key={index}>
              <span style={{ fontSize: '0.75rem', color: 'var(--color-accent-primary)' }}>{round.split(' ')[0]}</span>
              {index < company.rounds.length - 1 && <span style={{ color: 'var(--color-border)', fontSize: '0.75rem' }}>→</span>}
            </React.Fragment>
          ))}
        </div>
      </div>
      
      <button className="btn btn-outline" style={{ marginTop: 'var(--spacing-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
        View Guide <FaChevronRight style={{ fontSize: '0.7rem' }} />
      </button>
    </div>
  );
};

export default CompanyCard;

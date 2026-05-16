import React from 'react';
import { FaMapMarkerAlt, FaBriefcase, FaDollarSign, FaClock, FaChevronRight } from 'react-icons/fa';

const JobCard = ({ job, onClick }) => {
  return (
    <div 
      className="glass-card flex flex-col gap-md clickable" 
      style={{ cursor: 'pointer', transition: 'all 0.3s ease' }}
      onClick={() => onClick && onClick(job)}
    >
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-md">
          <div style={{ width: '50px', height: '50px', borderRadius: '8px', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--color-accent-primary)' }}>
            {job.company.charAt(0)}
          </div>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.1rem' }}>{job.title}</h3>
            <p style={{ margin: 0, color: 'var(--color-text-secondary)', fontSize: '0.85rem' }}>{job.company}</p>
          </div>
        </div>
        <span className={`badge ${job.type === 'Full-time' ? 'badge-primary' : ''}`} style={{ fontSize: '0.7rem' }}>{job.type}</span>
      </div>
      
      <div className="flex gap-md" style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem', flexWrap: 'wrap' }}>
        <div className="flex items-center gap-sm"><FaMapMarkerAlt /> {job.location}</div>
        <div className="flex items-center gap-sm"><FaBriefcase /> {job.experience}</div>
        {job.salary && <div className="flex items-center gap-sm"><FaDollarSign /> {job.salary}</div>}
      </div>
      
      <div className="flex gap-sm" style={{ flexWrap: 'wrap', marginTop: 'auto' }}>
        {job.skills.slice(0, 3).map((skill, index) => (
          <span key={index} className="badge" style={{ fontSize: '0.7rem', background: 'rgba(255,255,255,0.05)' }}>{skill}</span>
        ))}
        {job.skills.length > 3 && <span style={{ fontSize: '0.7rem', color: 'var(--color-text-secondary)' }}>+{job.skills.length - 3}</span>}
      </div>
      
      <div style={{ marginTop: 'var(--spacing-md)' }}>
        <button className="btn btn-outline" style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
          View Details <FaChevronRight style={{ fontSize: '0.7rem' }} />
        </button>
      </div>
    </div>
  );
};

export default JobCard;

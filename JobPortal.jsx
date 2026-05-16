import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { FaSearch, FaFilter, FaChevronLeft, FaBuilding, FaMapMarkerAlt, FaBriefcase, FaDollarSign, FaCheckCircle, FaPaperPlane } from 'react-icons/fa';
import JobCard from '../components/JobCard';
import { jobsData } from '../data/mockData';

const JobPortal = () => {
  const [searchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [applied, setApplied] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    type: [],
    location: []
  });

  // Handle URL ID selection
  useEffect(() => {
    const id = searchParams.get('id');
    if (id) {
      const job = jobsData.find(j => j.id === parseInt(id));
      if (job) setSelectedJob(job);
    }
  }, [searchParams]);

  const handleTypeChange = (type) => {
    setActiveFilters(prev => ({
      ...prev,
      type: prev.type.includes(type) 
        ? prev.type.filter(t => t !== type) 
        : [...prev.type, type]
    }));
  };

  const filteredJobs = jobsData.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          job.skills.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesType = activeFilters.type.length === 0 || activeFilters.type.includes(job.type);
    
    return matchesSearch && matchesType;
  });

  const handleApply = (e) => {
    e.preventDefault();
    setApplied(true);
    setTimeout(() => {
      setApplied(false);
      setSelectedJob(null);
      alert(`Application submitted successfully for ${selectedJob.title} at ${selectedJob.company}!`);
    }, 1500);
  };

  if (selectedJob) {
    return (
      <div className="container section animate-fade-in">
        <button 
          className="btn btn-secondary" 
          onClick={() => setSelectedJob(null)}
          style={{ marginBottom: 'var(--spacing-lg)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <FaChevronLeft /> Back to Jobs
        </button>

        <div className="grid grid-cols-2" style={{ gridTemplateColumns: '2fr 1.2fr' }}>
          {/* Job Details */}
          <div className="flex flex-col gap-lg">
            <div className="glass-card flex flex-col gap-md">
              <div className="flex items-center gap-xl">
                <div style={{ width: '80px', height: '80px', borderRadius: '12px', background: 'rgba(255,255,255,0.05)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', fontWeight: 'bold', color: 'var(--color-accent-primary)', border: '1px solid var(--color-border)' }}>
                  {selectedJob.company.charAt(0)}
                </div>
                <div>
                  <h1 style={{ marginBottom: '0.25rem' }}>{selectedJob.title}</h1>
                  <p style={{ fontSize: '1.2rem', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <FaBuilding style={{ fontSize: '1rem' }} /> {selectedJob.company}
                  </p>
                </div>
              </div>

              <div className="flex gap-xl" style={{ marginTop: 'var(--spacing-md)', borderTop: '1px solid var(--color-border)', paddingTop: 'var(--spacing-lg)' }}>
                <div>
                  <p style={{ margin: 0, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Location</p>
                  <p style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}><FaMapMarkerAlt style={{ color: 'var(--color-accent-primary)' }} /> {selectedJob.location}</p>
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Experience</p>
                  <p style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}><FaBriefcase style={{ color: 'var(--color-accent-primary)' }} /> {selectedJob.experience}</p>
                </div>
                <div>
                  <p style={{ margin: 0, fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px' }}>Salary</p>
                  <p style={{ fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}><FaDollarSign style={{ color: 'var(--color-accent-primary)' }} /> {selectedJob.salary || 'Competitive'}</p>
                </div>
              </div>
            </div>

            <div className="glass-card">
              <h2 style={{ marginBottom: 'var(--spacing-md)' }}>About the Role</h2>
              <p>{selectedJob.description}</p>
              <h3 style={{ marginTop: 'var(--spacing-lg)', marginBottom: 'var(--spacing-md)' }}>Key Responsibilities</h3>
              <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li style={{ listStyleType: 'disc' }}>Collaborate with cross-functional teams to define and ship new features.</li>
                <li style={{ listStyleType: 'disc' }}>Write clean, maintainable, and efficient code following best practices.</li>
                <li style={{ listStyleType: 'disc' }}>Troubleshoot and debug issues to optimize performance.</li>
                <li style={{ listStyleType: 'disc' }}>Participate in code reviews and contribute to architectural decisions.</li>
              </ul>

              <h3 style={{ marginTop: 'var(--spacing-lg)', marginBottom: 'var(--spacing-md)' }}>Required Skills</h3>
              <div className="flex gap-md" style={{ flexWrap: 'wrap' }}>
                {selectedJob.skills.map((skill, i) => (
                  <span key={i} className="badge badge-primary" style={{ padding: '0.5rem 1rem' }}>{skill}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Apply Form */}
          <div className="flex flex-col gap-lg">
            <div className="glass-card" style={{ position: 'sticky', top: '100px' }}>
              <h3 style={{ marginBottom: 'var(--spacing-lg)' }}>Apply for this position</h3>
              {applied ? (
                <div style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
                  <FaCheckCircle style={{ fontSize: '3rem', color: 'var(--color-success)', marginBottom: 'var(--spacing-md)' }} />
                  <h4>Applying...</h4>
                </div>
              ) : (
                <form className="flex flex-col gap-md" onSubmit={handleApply}>
                  <div className="flex flex-col gap-xs">
                    <label style={{ fontSize: '0.85rem' }}>Upload Resume (PDF)</label>
                    <input type="file" required style={{ width: '100%', padding: '0.5rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--border-radius-sm)', border: '1px dashed var(--color-border)' }} />
                  </div>
                  <div className="flex flex-col gap-xs">
                    <label style={{ fontSize: '0.85rem' }}>Cover Letter / Message</label>
                    <textarea 
                      placeholder="Why should we hire you?" 
                      rows="4" 
                      style={{ width: '100%', padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--color-border)', color: 'white', outline: 'none' }}
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.85rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                    <FaPaperPlane /> Submit Application
                  </button>
                </form>
              )}
            </div>

            <div className="glass-card" style={{ background: 'rgba(59, 130, 246, 0.1)' }}>
              <h4>Safe Job Hunting</h4>
              <p style={{ fontSize: '0.85rem', margin: 0 }}>
                Never pay any money for a job. Sattwik.JOBS ensures all listings are verified, but always stay cautious.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container section animate-fade-in">
      <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-xxl)' }}>
        <h1>Discover <span className="text-gradient">Opportunities</span></h1>
        <p>Showing {filteredJobs.length} jobs matching your criteria.</p>
      </div>

      <div className="glass-card flex gap-md" style={{ marginBottom: 'var(--spacing-xl)', flexWrap: 'wrap' }}>
        <div style={{ flex: 1, position: 'relative' }}>
          <FaSearch style={{ position: 'absolute', top: '50%', transform: 'translateY(-50%)', left: '15px', color: 'var(--color-text-secondary)' }} />
          <input 
            type="text" 
            placeholder="Search by job title, company, or skills (e.g. React)..." 
            style={{ width: '100%', padding: '1rem 1rem 1rem 2.5rem', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--color-border)', background: 'rgba(255,255,255,0.05)', color: 'var(--color-text-primary)', fontSize: '1rem' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button className="btn btn-primary">Search</button>
      </div>

      <div className="grid grid-cols-4" style={{ gridTemplateColumns: '1fr 3fr' }}>
        {/* Filters Sidebar */}
        <div className="glass-card" style={{ height: 'fit-content' }}>
          <h3 style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--spacing-sm)' }}>Job Type</h3>
          <div className="flex flex-col gap-sm" style={{ marginTop: 'var(--spacing-md)' }}>
            {['Full-time', 'Internship', 'Contract'].map(type => (
              <label key={type} className="flex items-center gap-sm" style={{ cursor: 'pointer' }}>
                <input 
                  type="checkbox" 
                  checked={activeFilters.type.includes(type)}
                  onChange={() => handleTypeChange(type)}
                /> {type}
              </label>
            ))}
          </div>

          <h3 style={{ borderBottom: '1px solid var(--color-border)', paddingBottom: 'var(--spacing-sm)', marginTop: 'var(--spacing-lg)' }}>Popular Locations</h3>
          <div className="flex flex-col gap-sm" style={{ marginTop: 'var(--spacing-md)' }}>
            <label className="flex items-center gap-sm"><input type="checkbox" /> Remote</label>
            <label className="flex items-center gap-sm"><input type="checkbox" /> Bengaluru</label>
            <label className="flex items-center gap-sm"><input type="checkbox" /> Hyderabad</label>
          </div>
          
          <button 
            className="btn btn-outline" 
            style={{ width: '100%', marginTop: 'var(--spacing-lg)', fontSize: '0.85rem' }}
            onClick={() => setActiveFilters({ type: [], location: [] })}
          >
            Clear All Filters
          </button>
        </div>

        {/* Job Listings */}
        <div className="grid grid-cols-2">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <JobCard key={job.id} job={job} onClick={setSelectedJob} />
            ))
          ) : (
            <div style={{ gridColumn: 'span 2', textAlign: 'center', padding: 'var(--spacing-xl)' }}>
              <h3>No jobs found matching your search.</h3>
              <p>Try different keywords or clear your filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobPortal;

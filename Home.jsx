import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import JobCard from '../components/JobCard';
import TopicCard from '../components/TopicCard';
import { jobsData, dsaTopicsData } from '../data/mockData';
import { FaCode, FaLightbulb, FaChevronDown, FaChevronUp } from 'react-icons/fa';

const Home = () => {
  const navigate = useNavigate();
  const featuredJobs = jobsData.slice(0, 3);
  const popularTopics = dsaTopicsData.slice(0, 3);
  const [expandedTopic, setExpandedTopic] = useState(null);

  const handleJobClick = (job) => {
    navigate(`/jobs?id=${job.id}`);
  };

  const handleTopicClick = (topic) => {
    navigate(`/dsa?id=${topic.id}`);
  };

  const cheatSheetData = [
    {
      topic: 'Arrays & Hashing',
      problems: [
        { name: 'Two Sum', sol: 'Use HashMap to store (target - num, index) for O(N) lookup.' },
        { name: 'Contains Duplicate', sol: 'Use a HashSet; if element exists, return true. O(N) time.' },
        { name: 'Valid Anagram', sol: 'Compare character frequency counts using a Hash Map or array.' }
      ]
    },
    {
      topic: 'Two Pointers',
      problems: [
        { name: 'Valid Palindrome', sol: 'Clean string and use two pointers (left, right) meeting at center.' },
        { name: '3Sum', sol: 'Sort array, fix one number, and use Two Pointers for the other two.' }
      ]
    },
    {
      topic: 'Sliding Window',
      problems: [
        { name: 'Best Time to Buy/Sell Stock', sol: 'Track min_price and calculate max_profit at each step.' },
        { name: 'Longest Substring', sol: 'Use a set to track window and move left pointer on duplicates.' }
      ]
    },
    {
      topic: 'Binary Search',
      problems: [
        { name: 'Binary Search', sol: 'Standard l=0, r=n-1; calculate mid and narrow range by half.' },
        { name: 'Search 2D Matrix', sol: 'Treat matrix as a flattened array and apply Binary Search.' }
      ]
    }
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="section" style={{ background: 'var(--gradient-hero)', minHeight: '70vh', display: 'flex', alignItems: 'center' }}>
        <div className="container flex flex-col items-center" style={{ textAlign: 'center' }}>
          <span className="badge badge-primary" style={{ marginBottom: 'var(--spacing-md)' }}>🚀 Empowering Tech Careers</span>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', maxWidth: '900px', lineHeight: '1.1', marginBottom: 'var(--spacing-lg)' }}>
            Your Complete Roadmap to <span className="text-gradient">Tech Success</span>
          </h1>
          <p style={{ fontSize: '1.1rem', maxWidth: '700px', marginBottom: 'var(--spacing-xl)', color: 'var(--color-text-secondary)' }}>
            One platform for everything: Jobs, DSA Prep, CS Fundamentals, and Company Guides. Start your journey today.
          </p>
          <div className="flex gap-md" style={{ flexWrap: 'wrap', justifyContent: 'center' }}>
            <Link to="/jobs" className="btn btn-primary">Find Jobs</Link>
            <Link to="/dsa" className="btn btn-secondary">Start Coding</Link>
          </div>
          
          <div className="flex gap-xxl" style={{ marginTop: 'var(--spacing-xxl)', flexWrap: 'wrap', justifyContent: 'center' }}>
            <div className="glass-card" style={{ padding: 'var(--spacing-md) var(--spacing-xl)', textAlign: 'center' }}>
              <h2 className="text-gradient" style={{ margin: 0 }}>{jobsData.length}+</h2>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>Active Jobs</p>
            </div>
            <div className="glass-card" style={{ padding: 'var(--spacing-md) var(--spacing-xl)', textAlign: 'center' }}>
              <h2 className="text-gradient" style={{ margin: 0 }}>0</h2>
              <p style={{ margin: 0, fontSize: '0.9rem' }}>Problems Solved</p>
            </div>
          </div>
        </div>
      </section>

      {/* NEW: DSA Mastery Cheat Sheet Section */}
      <section className="section container">
        <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
          <h2 className="text-gradient">DSA Master Cheat Sheet</h2>
          <p>Quick logic for the most frequent interview problems.</p>
        </div>
        
        <div className="glass-card" style={{ padding: '0', overflow: 'hidden' }}>
          {cheatSheetData.map((group, idx) => (
            <div key={idx} style={{ borderBottom: idx < cheatSheetData.length - 1 ? '1px solid var(--color-border)' : 'none' }}>
              <button 
                onClick={() => setExpandedTopic(expandedTopic === idx ? null : idx)}
                style={{ 
                  width: '100%', 
                  padding: '1.25rem var(--spacing-xl)', 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'center', 
                  background: expandedTopic === idx ? 'rgba(255,255,255,0.03)' : 'transparent',
                  border: 'none',
                  color: 'white',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <h3 style={{ margin: 0, fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  <FaCode style={{ color: 'var(--color-accent-primary)' }} /> {group.topic}
                </h3>
                {expandedTopic === idx ? <FaChevronUp /> : <FaChevronDown />}
              </button>
              
              {expandedTopic === idx && (
                <div className="animate-fade-in" style={{ padding: '0 var(--spacing-xl) 1.25rem var(--spacing-xl)' }}>
                  <div className="flex flex-col gap-sm">
                    {group.problems.map((p, pIdx) => (
                      <div key={pIdx} style={{ padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: 'var(--border-radius-sm)', border: '1px solid rgba(255,255,255,0.05)' }}>
                        <div style={{ fontWeight: 'bold', color: 'var(--color-accent-primary)', marginBottom: '0.25rem' }}>{p.name}</div>
                        <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-secondary)', display: 'flex', alignItems: 'start', gap: '0.5rem' }}>
                          <FaLightbulb style={{ color: 'var(--color-warning)', marginTop: '3px', flexShrink: 0 }} /> {p.sol}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop: '1rem', textAlign: 'right' }}>
                    <Link to="/dsa" style={{ fontSize: '0.85rem', color: 'var(--color-accent-primary)', textDecoration: 'none', fontWeight: 'bold' }}>
                      Practice all {group.topic} problems →
                    </Link>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Featured Jobs Section */}
      <section className="section container">
        <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-xl)' }}>
          <div>
            <h2>Featured <span className="text-gradient">Opportunities</span></h2>
            <p style={{ margin: 0 }}>Apply to top tech roles today.</p>
          </div>
          <Link to="/jobs" className="btn btn-outline">All Jobs</Link>
        </div>
        <div className="grid grid-cols-3">
          {featuredJobs.map((job) => (
            <JobCard key={job.id} job={job} onClick={handleJobClick} />
          ))}
        </div>
      </section>

      {/* Quick Prep Section */}
      <section className="section" style={{ background: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
            <h2>Master the <span className="text-gradient">Fundamentals</span></h2>
            <p>Structured path to crack your dream interview.</p>
          </div>
          <div className="grid grid-cols-3">
            {popularTopics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} onClick={handleTopicClick} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

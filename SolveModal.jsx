import React, { useState } from 'react';
import { FaTimes, FaPlay, FaCloudUploadAlt, FaCheckCircle, FaCode } from 'react-icons/fa';
import './SignInModal.css';

const SolveModal = ({ isOpen, onClose, problem, onSolveSuccess }) => {
  const [code, setCode] = useState(`// Write your solution for ${problem?.title || 'this problem'} here
class Solution {
    public int solve() {
        // Your code here
        return 0;
    }
}`);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSolved, setIsSolved] = useState(false);

  if (!isOpen || !problem) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate compilation and test cases
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSolved(true);
      setTimeout(() => {
        onSolveSuccess(problem.id);
        onClose();
        setIsSolved(false);
      }, 1500);
    }, 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-card animate-fade-in" style={{ maxWidth: '900px', width: '90%', height: '85vh', display: 'flex', flexDirection: 'column' }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><FaTimes /></button>
        
        <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-md)' }}>
          <div>
            <h2 className="text-gradient" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaCode /> Solving: {problem.title}
            </h2>
            <div className="flex gap-sm" style={{ marginTop: '0.25rem' }}>
              <span className={`badge ${problem.difficulty === 'Easy' ? 'badge-primary' : ''}`}>{problem.difficulty}</span>
              <span className="badge">Java 17</span>
            </div>
          </div>
          <div className="flex gap-md">
            <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FaPlay /> Run Tests
            </button>
            <button 
              className="btn btn-primary" 
              onClick={handleSubmit} 
              disabled={isSubmitting || isSolved}
              style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
            >
              <FaCloudUploadAlt /> {isSubmitting ? 'Submitting...' : 'Submit Code'}
            </button>
          </div>
        </div>

        <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: 'var(--spacing-md)', overflow: 'hidden' }}>
          {/* Problem Description */}
          <div style={{ 
            background: 'rgba(255,255,255,0.02)', 
            padding: 'var(--spacing-md)', 
            borderRadius: 'var(--border-radius-md)', 
            border: '1px solid var(--color-border)',
            overflowY: 'auto',
            fontSize: '0.95rem'
          }}>
            <h3>Description</h3>
            <p>Implement a function to solve **{problem.title}**.</p>
            <p>Example 1:</p>
            <pre style={{ background: 'rgba(0,0,0,0.3)', padding: '0.5rem', borderRadius: '4px' }}>
              Input: data = [1, 2, 3]<br/>Output: 6
            </pre>
            <h4 style={{ marginTop: 'var(--spacing-lg)' }}>Constraints:</h4>
            <ul style={{ paddingLeft: '1.2rem' }}>
              <li>Time Complexity: O(N)</li>
              <li>Space Complexity: O(1)</li>
            </ul>
          </div>

          {/* Editor Simulation */}
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column' }}>
            {isSolved ? (
              <div style={{ 
                position: 'absolute', 
                inset: 0, 
                background: 'rgba(15,23,42,0.95)', 
                zIndex: 10, 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center',
                borderRadius: 'var(--border-radius-md)'
              }}>
                <FaCheckCircle style={{ fontSize: '4rem', color: 'var(--color-success)', marginBottom: 'var(--spacing-md)' }} />
                <h2 className="text-gradient">All Test Cases Passed!</h2>
                <p>Problem marked as solved.</p>
              </div>
            ) : null}
            
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              style={{ 
                flex: 1, 
                background: '#0a0f1d', 
                color: '#e2e8f0', 
                fontFamily: 'monospace', 
                fontSize: '0.9rem', 
                padding: '1rem', 
                borderRadius: 'var(--border-radius-md)', 
                border: '1px solid var(--color-border)',
                resize: 'none',
                outline: 'none',
                lineHeight: '1.5'
              }}
            ></textarea>
          </div>
        </div>

        <div style={{ marginTop: 'var(--spacing-md)', padding: '0.75rem', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--border-radius-sm)', fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>
          {isSubmitting ? (
            <span className="animate-pulse">Compiling solution and running test cases...</span>
          ) : (
            'Ready to submit. All test cases will be run against your code.'
          )}
        </div>
      </div>
    </div>
  );
};

export default SolveModal;

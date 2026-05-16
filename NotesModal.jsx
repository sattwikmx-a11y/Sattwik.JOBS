import React from 'react';
import { FaTimes, FaBook, FaCheck, FaFilePdf, FaDownload } from 'react-icons/fa';
import './SignInModal.css';

const NotesModal = ({ isOpen, onClose, topicName }) => {
  if (!isOpen || !topicName) return null;

  const handleDownload = () => {
    // Simulate PDF generation/download
    const link = document.createElement('a');
    link.href = '#';
    link.download = `${topicName}_Notes_Sattwik_JOBS.pdf`;
    alert(`Generating PDF for ${topicName}... Your download will start shortly.`);
  };

  const notesContent = {
    'Number System': `### Number System Fundamentals

1. **Classification of Numbers**:
   - Natural Numbers: 1, 2, 3, ...
   - Whole Numbers: 0, 1, 2, ...
   - Integers: ..., -2, -1, 0, 1, 2, ...
   - Rational Numbers: Can be expressed as p/q.

2. **Divisibility Rules**:
   - Divisibility by 2: Last digit is even.
   - Divisibility by 3: Sum of digits is divisible by 3.
   - Divisibility by 5: Last digit is 0 or 5.

3. **Important Formulas**:
   - Sum of first n natural numbers = n(n+1)/2
   - Sum of first n odd numbers = n^2
   - Sum of first n even numbers = n(n+1)`,
    
    'Operating Systems': `### OS Core Concepts

1. **Process vs Thread**:
   - A **Process** is a program in execution with its own address space.
   - A **Thread** is a lightweight process within a process, sharing the same address space.

2. **CPU Scheduling**:
   - FCFS: First Come First Served.
   - SJF: Shortest Job First.
   - Round Robin: Time-slice based execution.

3. **Deadlock Conditions**:
   - Mutual Exclusion
   - Hold and Wait
   - No Preemption
   - Circular Wait`,

    'Database Management Systems': `### DBMS & SQL Notes

1. **ACID Properties**:
   - **Atomicity**: All or nothing.
   - **Consistency**: Valid state before and after.
   - **Isolation**: Concurrent transactions don't interfere.
   - **Durability**: Committed changes are permanent.

2. **Normalization**:
   - 1NF: Atomic values.
   - 2NF: No partial dependency.
   - 3NF: No transitive dependency.

3. **SQL Joins**:
   - Inner Join: Returns matching rows.
   - Left Join: All left rows + matching right rows.
   - Right Join: All right rows + matching left rows.`
  };

  const currentNotes = notesContent[topicName] || `### ${topicName} Study Material

1. **Overview**: Detailed concepts for ${topicName} will go here.
2. **Key Points**:
   - Point A: Essential rule for this topic.
   - Point B: Common mistakes to avoid.
   - Point C: Quick calculation shortcut.

3. **Summary**: Keep practicing to master this concept!`;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-card animate-fade-in" style={{ maxWidth: '600px', maxHeight: '85vh', overflow: 'hidden', display: 'flex', flexDirection: 'column' }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><FaTimes /></button>
        
        <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-md)' }}>
          <h2 className="text-gradient" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FaBook /> Notes: {topicName}
          </h2>
          <button 
            className="btn btn-secondary" 
            style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
            onClick={handleDownload}
          >
            <FaFilePdf style={{ color: '#ef4444' }} /> PDF
          </button>
        </div>

        <div style={{ 
          flex: 1,
          overflowY: 'auto',
          padding: 'var(--spacing-md)', 
          background: 'rgba(255, 255, 255, 0.02)', 
          borderRadius: 'var(--border-radius-md)',
          border: '1px solid var(--color-border)',
          lineHeight: '1.8'
        }}>
          {currentNotes.split('\n').map((line, i) => {
            if (line.startsWith('###')) return <h3 key={i} style={{ color: 'var(--color-accent-primary)', marginTop: '1rem', marginBottom: '0.5rem' }}>{line.replace('### ', '')}</h3>;
            if (line.match(/^\d+\./)) return <div key={i} style={{ fontWeight: '600', marginTop: '0.75rem' }}>{line}</div>;
            if (line.startsWith('   -')) return <div key={i} style={{ marginLeft: '1.5rem', fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>• {line.replace('   -', '')}</div>;
            return <p key={i} style={{ fontSize: '0.95rem', margin: '0.25rem 0' }}>{line}</p>;
          })}
        </div>

        <div className="flex justify-between items-center" style={{ marginTop: 'var(--spacing-md)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-success)', fontSize: '0.85rem' }}>
            <FaCheck /> Mark as Read
          </div>
          <button className="btn btn-primary" onClick={onClose}>Got it!</button>
        </div>
      </div>
    </div>
  );
};

export default NotesModal;

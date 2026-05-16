import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import TopicCard from '../components/TopicCard';
import SolutionModal from '../components/SolutionModal';
import SolveModal from '../components/SolveModal';
import { FaTrophy, FaFire, FaChevronLeft, FaExternalLinkAlt, FaCheckCircle, FaRegCircle } from 'react-icons/fa';
import { dsaTopicsData as initialData } from '../data/mockData';

const DsaPrep = () => {
  const [searchParams] = useSearchParams();
  const [dsaData, setDsaData] = useState(initialData);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedProblem, setSelectedProblem] = useState(null);
  const [isSolutionOpen, setIsSolutionOpen] = useState(false);
  const [isSolveOpen, setIsSolveOpen] = useState(false);

  // Handle URL ID selection
  useEffect(() => {
    const id = searchParams.get('id');
    if (id) {
      const topic = dsaData.find(t => t.id === parseInt(id));
      if (topic) setSelectedTopic(topic);
    }
  }, [searchParams, dsaData]);

  const handleTopicClick = (topic) => {
    setSelectedTopic(topic);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewSolution = (problem) => {
    setSelectedProblem(problem);
    setIsSolutionOpen(true);
  };

  const handleOpenSolve = (problem) => {
    setSelectedProblem(problem);
    setIsSolveOpen(true);
  };

  const handleSolveSuccess = (problemId) => {
    // Update local state to mark as solved
    const newData = dsaData.map(topic => {
      if (topic.id === selectedTopic.id) {
        const newQuestions = topic.questions.map(q => 
          q.id === problemId ? { ...q, status: 'Solved' } : q
        );
        const solvedCount = newQuestions.filter(q => q.status === 'Solved').length;
        return { 
          ...topic, 
          questions: newQuestions, 
          completedCount: solvedCount,
          progress: (solvedCount / topic.totalQuestions) * 100 
        };
      }
      return topic;
    });
    
    setDsaData(newData);
    // Update selectedTopic to reflect changes
    const updatedSelected = newData.find(t => t.id === selectedTopic.id);
    setSelectedTopic(updatedSelected);
  };

  const totalSolved = dsaData.reduce((acc, topic) => acc + topic.completedCount, 0);

  if (selectedTopic) {
    return (
      <div className="container section animate-fade-in">
        <button 
          className="btn btn-secondary" 
          onClick={() => setSelectedTopic(null)}
          style={{ marginBottom: 'var(--spacing-lg)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <FaChevronLeft /> Back to Topics
        </button>

        <div className="glass-card" style={{ marginBottom: 'var(--spacing-xl)', borderLeft: '4px solid var(--color-accent-primary)' }}>
          <h1>{selectedTopic.name}</h1>
          <p>{selectedTopic.description}</p>
          <div className="flex gap-md" style={{ marginTop: 'var(--spacing-md)' }}>
            <span className="badge badge-primary">{selectedTopic.completedCount} / {selectedTopic.totalQuestions} Solved</span>
            <span className="badge">Difficulty: Mixed</span>
          </div>
        </div>

        <div className="glass-card">
          <h2 style={{ marginBottom: 'var(--spacing-lg)' }}>Problem Set</h2>
          <div className="flex flex-col gap-sm">
            {selectedTopic.questions ? selectedTopic.questions.map((q) => (
              <div 
                key={q.id} 
                className="flex justify-between items-center" 
                style={{ 
                  padding: '1rem', 
                  background: 'rgba(255,255,255,0.03)', 
                  borderRadius: 'var(--border-radius-md)',
                  border: '1px solid var(--color-border)',
                  transition: 'background 0.2s'
                }}
              >
                <div className="flex items-center gap-md">
                  {q.status === 'Solved' ? (
                    <FaCheckCircle style={{ color: 'var(--color-success)' }} />
                  ) : (
                    <FaRegCircle style={{ color: 'var(--color-text-secondary)' }} />
                  )}
                  <div>
                    <div style={{ fontWeight: 600 }}>{q.title}</div>
                    <div style={{ fontSize: '0.8rem', color: q.difficulty === 'Easy' ? 'var(--color-success)' : 'var(--color-warning)' }}>
                      {q.difficulty}
                    </div>
                  </div>
                </div>
                <div className="flex gap-md">
                  <button 
                    className="btn btn-outline" 
                    style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
                    onClick={() => handleViewSolution(q)}
                  >
                    Solution
                  </button>
                  <button 
                    className="btn btn-primary" 
                    style={{ padding: '0.4rem 1rem', fontSize: '0.85rem' }}
                    onClick={() => handleOpenSolve(q)}
                    disabled={q.status === 'Solved'}
                  >
                    {q.status === 'Solved' ? 'Solved' : 'Solve'} <FaExternalLinkAlt style={{ fontSize: '0.7rem', marginLeft: '0.3rem' }} />
                  </button>
                </div>
              </div>
            )) : (
              <div style={{ textAlign: 'center', padding: 'var(--spacing-xl)', color: 'var(--color-text-secondary)' }}>
                No problems available for this topic yet. Stay tuned!
              </div>
            )}
          </div>
        </div>

        <SolutionModal 
          isOpen={isSolutionOpen} 
          onClose={() => setIsSolutionOpen(false)} 
          problem={selectedProblem} 
        />

        <SolveModal 
          isOpen={isSolveOpen}
          onClose={() => setIsSolveOpen(false)}
          problem={selectedProblem}
          onSolveSuccess={handleSolveSuccess}
        />
      </div>
    );
  }

  return (
    <div className="container section animate-fade-in">
      <div className="glass-card flex justify-between items-center" style={{ marginBottom: 'var(--spacing-xl)', background: 'linear-gradient(135deg, rgba(30,41,59,0.8), rgba(15,23,42,0.9))', borderLeft: '4px solid var(--color-accent-primary)', padding: 'var(--spacing-xl)' }}>
        <div>
          <h1 style={{ marginBottom: 'var(--spacing-sm)' }}>DSA <span className="text-gradient">Mastery Sheet</span></h1>
          <p style={{ margin: 0, maxWidth: '600px' }}>Follow this structured path to crack coding interviews. Your progress is saved locally.</p>
        </div>
        <div className="flex gap-lg" style={{ textAlign: 'center' }}>
          <div className="glass-card" style={{ padding: 'var(--spacing-md)' }}>
            <div style={{ fontSize: '2rem', color: 'var(--color-warning)', display: 'flex', justifyContent: 'center' }}><FaFire /></div>
            <div style={{ fontWeight: 'bold' }}>{totalSolved > 0 ? '1' : '0'} Day Streak</div>
          </div>
          <div className="glass-card" style={{ padding: 'var(--spacing-md)' }}>
            <div style={{ fontSize: '2rem', color: 'var(--color-accent-primary)', display: 'flex', justifyContent: 'center' }}><FaTrophy /></div>
            <div style={{ fontWeight: 'bold' }}>{totalSolved} Solved</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3">
        {dsaData.map((topic) => (
          <TopicCard key={topic.id} topic={topic} onClick={handleTopicClick} />
        ))}
      </div>
    </div>
  );
};

export default DsaPrep;

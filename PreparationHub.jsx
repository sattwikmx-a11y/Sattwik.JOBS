import React, { useState, useEffect } from 'react';
import TopicCard from '../components/TopicCard';
import NotesModal from '../components/NotesModal';
import QuizModal from '../components/QuizModal';
import { FaChevronLeft, FaBookOpen, FaQuestionCircle, FaLightbulb, FaTrophy, FaChartLine } from 'react-icons/fa';
import { aptitudeData as initialApti, technicalData as initialTech } from '../data/mockData';

const PreparationHub = () => {
  const [activeTab, setActiveTab] = useState('aptitude');
  const [aptiData, setAptiData] = useState(initialApti);
  const [techData, setTechData] = useState(initialTech);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedNote, setSelectedNote] = useState(null);
  const [isNotesOpen, setIsNotesOpen] = useState(false);
  const [quizInfo, setQuizInfo] = useState({ isOpen: false, topicName: '', level: '' });

  const topicsToDisplay = activeTab === 'aptitude' ? aptiData : techData;

  const handleTopicClick = (topic) => {
    setSelectedTopic(topic);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReadNotes = (topicName) => {
    setSelectedNote(topicName);
    setIsNotesOpen(true);
  };

  const handleStartQuiz = (level, topicName) => {
    setQuizInfo({ 
      isOpen: true, 
      topicName: topicName || (selectedTopic ? selectedTopic.name : 'Aptitude'), 
      level 
    });
  };

  const handleQuizComplete = (topicName, score) => {
    const updateFn = (prev) => prev.map(t => {
      if (t.name === topicName) {
        const newCount = Math.min(t.totalQuestions, t.completedCount + (score * 5));
        return { ...t, completedCount: newCount };
      }
      return t;
    });

    if (topicName.includes('Aptitude') || activeTab === 'aptitude') setAptiData(updateFn);
    else setTechData(updateFn);
  };

  return (
    <div className="container section animate-fade-in">
      {selectedTopic ? (
        /* Detailed Topic View */
        <div className="animate-fade-in">
          <button 
            className="btn btn-secondary" 
            onClick={() => setSelectedTopic(null)}
            style={{ marginBottom: 'var(--spacing-lg)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
          >
            <FaChevronLeft /> Back to Prep Hub
          </button>

          <div className="glass-card flex justify-between items-center" style={{ marginBottom: 'var(--spacing-xl)', borderLeft: '4px solid var(--color-accent-primary)' }}>
            <div>
              <h1>{selectedTopic.name}</h1>
              <p>{selectedTopic.description}</p>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '2rem', color: 'var(--color-accent-primary)' }}><FaChartLine /></div>
              <div style={{ fontWeight: 'bold' }}>{Math.round((selectedTopic.completedCount / selectedTopic.totalQuestions) * 100)}% Mastered</div>
            </div>
          </div>

          <div className="grid grid-cols-2" style={{ gridTemplateColumns: '1.5fr 1fr' }}>
            <div className="glass-card">
              <h2 style={{ marginBottom: 'var(--spacing-md)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FaBookOpen /> Key Concepts
              </h2>
              <div className="flex flex-col gap-md">
                {selectedTopic.topics ? selectedTopic.topics.map((item, idx) => (
                  <div key={idx} style={{ padding: '1.25rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--color-border)' }}>
                    <h4 style={{ color: 'var(--color-accent-primary)', marginBottom: '0.5rem' }}>{item}</h4>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>
                      Detailed study material and formulas for {item.toLowerCase()}.
                    </p>
                    <button 
                      className="btn btn-outline" 
                      style={{ marginTop: '1rem', padding: '0.5rem 1.25rem', fontSize: '0.85rem' }}
                      onClick={() => handleReadNotes(item)}
                    >
                      Read Notes
                    </button>
                  </div>
                )) : <p>No notes available.</p>}
              </div>
            </div>

            <div className="flex flex-col gap-lg">
              <div className="glass-card">
                <h3 style={{ marginBottom: 'var(--spacing-md)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <FaQuestionCircle /> Practice Sessions
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--color-text-secondary)' }}>Test your knowledge with timed sessions.</p>
                <div className="flex flex-col gap-md" style={{ marginTop: 'var(--spacing-lg)' }}>
                  <div className="flex justify-between items-center" style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--color-border)' }}>
                    <div>
                      <div style={{ fontWeight: 'bold' }}>Basic Quiz</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>10 Qs | 1 Min</div>
                    </div>
                    <button className="btn btn-primary" onClick={() => handleStartQuiz('Basic')}>Start</button>
                  </div>
                  <div className="flex justify-between items-center" style={{ padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--color-border)' }}>
                    <div>
                      <div style={{ fontWeight: 'bold' }}>Advanced</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>20 Qs | 5 Mins</div>
                    </div>
                    <button className="btn btn-primary" onClick={() => handleStartQuiz('Advanced')}>Start</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Main Grid View */
        <div className="animate-fade-in">
          <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
            <h1>Preparation <span className="text-gradient">Hub</span></h1>
            <p>Master Aptitude, Reasoning, and CS Fundamentals with our structured materials.</p>
          </div>

          <div className="flex justify-center gap-md" style={{ marginBottom: 'var(--spacing-xxl)' }}>
            <button 
              className={`btn ${activeTab === 'aptitude' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('aptitude')}
              style={{ width: '220px', padding: '0.75rem' }}
            >
              Aptitude & Reasoning
            </button>
            <button 
              className={`btn ${activeTab === 'technical' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setActiveTab('technical')}
              style={{ width: '220px', padding: '0.75rem' }}
            >
              CS Fundamentals
            </button>
          </div>

          <div className="grid grid-cols-3">
            {topicsToDisplay.map((topic) => (
              <TopicCard key={topic.id} topic={topic} onClick={handleTopicClick} />
            ))}
          </div>

          {/* Mock Test Section */}
          <div className="glass-card" style={{ marginTop: 'var(--spacing-xxl)', background: 'linear-gradient(135deg, rgba(30,41,59,0.9), rgba(15,23,42,1))', padding: 'var(--spacing-xl)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-20px', right: '-20px', fontSize: '8rem', color: 'rgba(255,255,255,0.03)', transform: 'rotate(-15deg)' }}>
              <FaTrophy />
            </div>
            <div style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
              <h2>Ready for a <span className="text-gradient">Full Mock Test?</span></h2>
              <p style={{ maxWidth: '600px', margin: '0 auto var(--spacing-lg) auto' }}>Simulate a real interview round with our comprehensive timed tests covering all topics.</p>
              <div className="flex justify-center gap-md">
                <button className="btn btn-primary" onClick={() => handleStartQuiz('Mock', 'Aptitude')}>Start Aptitude Mock</button>
                <button className="btn btn-outline" onClick={() => handleStartQuiz('Mock', 'DBMS')}>Start Technical Mock</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modals are always rendered at the bottom */}
      <NotesModal 
        isOpen={isNotesOpen} 
        onClose={() => setIsNotesOpen(false)} 
        topicName={selectedNote} 
      />

      <QuizModal 
        isOpen={quizInfo.isOpen}
        onClose={() => setQuizInfo({ ...quizInfo, isOpen: false })}
        topicName={quizInfo.topicName}
        level={quizInfo.level}
        onQuizComplete={handleQuizComplete}
      />
    </div>
  );
};

export default PreparationHub;

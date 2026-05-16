import React from 'react';
import { FaCheckCircle, FaLock, FaChevronRight } from 'react-icons/fa';

const TopicCard = ({ topic, onClick }) => {
  const isCompleted = topic.progress === 100;
  
  return (
    <div 
      className={`glass-card flex flex-col gap-sm ${topic.locked ? 'locked' : 'clickable'}`} 
      style={{ 
        borderLeft: `4px solid ${isCompleted ? 'var(--color-success)' : topic.locked ? 'var(--color-border)' : 'var(--color-accent-primary)'}`,
        cursor: topic.locked ? 'not-allowed' : 'pointer',
        opacity: topic.locked ? 0.7 : 1
      }}
      onClick={() => !topic.locked && onClick && onClick(topic)}
    >
      <div className="flex justify-between items-center">
        <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{topic.name}</h3>
        {isCompleted ? (
          <FaCheckCircle style={{ color: 'var(--color-success)' }} />
        ) : topic.locked ? (
          <FaLock style={{ color: 'var(--color-text-secondary)' }} />
        ) : (
          <FaChevronRight style={{ color: 'var(--color-text-secondary)', fontSize: '0.8rem' }} />
        )}
      </div>
      
      <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--color-text-secondary)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {topic.description}
      </p>
      
      <div style={{ marginTop: 'var(--spacing-md)' }}>
        <div className="flex justify-between" style={{ fontSize: '0.8rem', marginBottom: '0.25rem', color: 'var(--color-text-secondary)' }}>
          <span>{isCompleted ? 'Completed' : 'Progress'}</span>
          <span>{topic.completedCount} / {topic.totalQuestions}</span>
        </div>
        <div style={{ width: '100%', height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
          <div style={{ 
            width: `${(topic.completedCount / topic.totalQuestions) * 100}%`, 
            height: '100%', 
            background: isCompleted ? 'var(--color-success)' : 'var(--gradient-primary)',
            transition: 'width 0.5s ease'
          }}></div>
        </div>
      </div>
    </div>
  );
};

export default TopicCard;

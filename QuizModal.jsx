import React, { useState, useEffect } from 'react';
import { FaTimes, FaCheck, FaTrophy, FaHourglassHalf, FaArrowRight } from 'react-icons/fa';
import './SignInModal.css';

const QuizModal = ({ isOpen, onClose, topicName, level, onQuizComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [timeLeft, setTimeLeft] = useState(300); // 5 minutes for 10 questions

  // Timer logic
  useEffect(() => {
    if (isOpen && !showScore && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    } else if (timeLeft === 0 && !showScore) {
      setShowScore(true);
    }
  }, [isOpen, timeLeft, showScore]);

  // Reset when quiz changes
  useEffect(() => {
    if (isOpen) {
      setCurrentQuestion(0);
      setScore(0);
      setShowScore(false);
      setSelectedAnswer(null);
      setTimeLeft(300);
    }
  }, [isOpen, topicName, level]);

  if (!isOpen) return null;

  const quizData = {
    'Quantitative Aptitude': [
      { question: "If 15% of x is the same as 20% of y, then x:y is?", options: ["3:4", "4:3", "17:16", "16:17"], answer: "4:3" },
      { question: "A person crosses a 600m long street in 5 minutes. What is his speed in km/hr?", options: ["3.6", "7.2", "8.4", "10"], answer: "7.2" },
      { question: "What is the smallest prime number?", options: ["0", "1", "2", "3"], answer: "2" },
      { question: "The average of first five multiples of 3 is?", options: ["9", "12", "15", "18"], answer: "9" },
      { question: "A fruit seller had some apples. He sells 40% apples and still has 420 apples. How many apples did he have originally?", options: ["588", "600", "672", "700"], answer: "700" },
      { question: "What is 25% of 25% of 100?", options: ["6.25", "0.625", "62.5", "625"], answer: "6.25" },
      { question: "The square root of 0.0009 is?", options: ["0.03", "0.3", "0.003", "3"], answer: "0.03" },
      { question: "A train 132 m long passes a telegraph post in 6 seconds. Find the speed of the train.", options: ["70 km/hr", "72 km/hr", "79.2 km/hr", "80 km/hr"], answer: "79.2 km/hr" },
      { question: "The value of (1/2)^-2 is?", options: ["1/4", "4", "-4", "-1/4"], answer: "4" },
      { question: "If a:b = 2:3 and b:c = 4:5, then a:c is?", options: ["8:15", "15:8", "2:5", "3:4"], answer: "8:15" }
    ],
    'Operating Systems': [
      { question: "Which of the following is not a state of a process?", options: ["Running", "Blocked", "Ready", "Privileged"], answer: "Privileged" },
      { question: "The strategy of allowing processes that are logically runnable to be temporarily suspended is called?", options: ["Preemptive scheduling", "Non-preemptive", "FIFO", "SJF"], answer: "Preemptive scheduling" },
      { question: "A page fault occurs when?", options: ["Page is in memory", "Page is NOT in memory", "Process is blocked", "CPU is idle"], answer: "Page is NOT in memory" },
      { question: "Which scheduling algorithm is non-preemptive?", options: ["Round Robin", "Priority", "FCFS", "SRTF"], answer: "FCFS" },
      { question: "What is the main function of the command interpreter?", options: ["To provide interface", "To handle files", "To get and execute next command", "To manage memory"], answer: "To get and execute next command" },
      { question: "What is a shell?", options: ["Hardware", "Operating System", "Command Interpreter", "Tool"], answer: "Command Interpreter" },
      { question: "In OS, what is 'S' in SPOOLING?", options: ["System", "Simultaneous", "Shared", "Single"], answer: "Simultaneous" },
      { question: "What is the size of IPv6 address?", options: ["32 bits", "64 bits", "128 bits", "256 bits"], answer: "128 bits" },
      { question: "Which of the following is a synchronization tool?", options: ["Thread", "Pipe", "Semaphore", "Socket"], answer: "Semaphore" },
      { question: "What is thrashing?", options: ["High CPU usage", "High Paging activity", "Low memory", "Disk failure"], answer: "High Paging activity" }
    ],
    'DBMS': [
      { question: "Which SQL keyword is used to sort the result-set?", options: ["SORT BY", "ORDER BY", "GROUP BY", "ARRANGE"], answer: "ORDER BY" },
      { question: "In ER diagram, what does an ellipse represent?", options: ["Entity", "Relationship", "Attribute", "Weak Entity"], answer: "Attribute" },
      { question: "Which of the following is an aggregate function in SQL?", options: ["SELECT", "AVG", "WHERE", "DISTINCT"], answer: "AVG" },
      { question: "What does SQL stand for?", options: ["Simple Query Language", "Structured Query Language", "System Query Language", "Standard Query Language"], answer: "Structured Query Language" },
      { question: "A primary key must be?", options: ["Unique", "Not Null", "Both Unique and Not Null", "Null"], answer: "Both Unique and Not Null" },
      { question: "Which command is used to remove all records from a table?", options: ["DELETE", "REMOVE", "TRUNCATE", "DROP"], answer: "TRUNCATE" },
      { question: "What is 1NF in normalization?", options: ["No partial dependency", "No transitive dependency", "Atomic values", "Multivalued dependency"], answer: "Atomic values" },
      { question: "Which join returns all rows when there is a match in one of the tables?", options: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL JOIN"], answer: "FULL JOIN" },
      { question: "What is the default port for MySQL?", options: ["3306", "8080", "5432", "1521"], answer: "3306" },
      { question: "Which constraint is used to link two tables?", options: ["Primary Key", "Unique Key", "Foreign Key", "Check Key"], answer: "Foreign Key" }
    ],
    'Aptitude': [ // Mock Test
      { question: "Find missing: 2, 6, 12, 20, 30, ?", options: ["40", "42", "44", "46"], answer: "42" },
      { question: "Speed of boat 13 km/hr, stream 4 km/hr. Time for 68 km downstream?", options: ["2h", "3h", "4h", "5h"], answer: "4h" },
      { question: "HCF of 2/3, 8/9, 64/81, 10/27 is?", options: ["2/3", "2/81", "160/3", "81/2"], answer: "2/81" },
      { question: "If selling price is doubled, the profit triples. Find the profit percent.", options: ["66.6%", "100%", "105.3%", "120%"], answer: "100%" },
      { question: "Log 64 to the base 4 is?", options: ["2", "3", "4", "16"], answer: "3" },
      { question: "What is the probability of getting a sum 9 from two throws of a dice?", options: ["1/6", "1/8", "1/9", "1/12"], answer: "1/9" },
      { question: "A sum of money at simple interest amounts to Rs. 815 in 3 years and to Rs. 854 in 4 years. The sum is?", options: ["Rs. 650", "Rs. 690", "Rs. 698", "Rs. 700"], answer: "Rs. 698" },
      { question: "A and B can do a work in 12 days, B and C in 15 days, C and A in 20 days. If A, B, C work together, they will finish in?", options: ["5 days", "10 days", "15 days", "20 days"], answer: "10 days" },
      { question: "The area of a circle is 154 sq cm. Its perimeter is?", options: ["11 cm", "22 cm", "44 cm", "88 cm"], answer: "44 cm" },
      { question: "How many times in a day, are the hands of a clock in straight line but opposite in direction?", options: ["11", "22", "24", "48"], answer: "22" }
    ]
  };

  const questions = quizData[topicName] || quizData['Aptitude'];

  const handleAnswerClick = (option) => {
    setSelectedAnswer(option);
    if (option === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      const nextQuestion = currentQuestion + 1;
      if (nextQuestion < questions.length) {
        setCurrentQuestion(nextQuestion);
        setSelectedAnswer(null);
      } else {
        setShowScore(true);
        if (onQuizComplete) onQuizComplete(topicName, score + (option === questions[currentQuestion].answer ? 1 : 0));
      }
    }, 600);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content glass-card animate-fade-in" style={{ maxWidth: '550px' }} onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}><FaTimes /></button>
        
        {showScore ? (
          <div style={{ textAlign: 'center', padding: 'var(--spacing-xl)' }}>
            <FaTrophy style={{ fontSize: '4.5rem', color: 'var(--color-warning)', marginBottom: 'var(--spacing-lg)' }} />
            <h2 className="text-gradient">Quiz Completed!</h2>
            <p style={{ fontSize: '1.2rem', margin: 'var(--spacing-md) 0' }}>
              Your Score: <span style={{ fontWeight: 'bold', color: 'var(--color-accent-primary)' }}>{score} / {questions.length}</span>
            </p>
            <p style={{ color: 'var(--color-text-secondary)', marginBottom: 'var(--spacing-lg)' }}>
              {score >= 8 ? 'Excellent work! You are a master.' : score >= 5 ? 'Good job! Keep practicing.' : 'Keep studying to improve your score.'}
            </p>
            <div className="flex gap-md" style={{ justifyContent: 'center' }}>
              <button className="btn btn-secondary" onClick={() => { setTimeLeft(300); setShowScore(false); setCurrentQuestion(0); setScore(0); }}>Try Again</button>
              <button className="btn btn-primary" onClick={onClose}>Back to Hub</button>
            </div>
          </div>
        ) : (
          <div>
            <div className="flex justify-between items-center" style={{ marginBottom: 'var(--spacing-xl)' }}>
              <div>
                <h3 className="text-gradient" style={{ margin: 0 }}>{topicName}</h3>
                <span className="badge" style={{ fontSize: '0.7rem' }}>{level}</span>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>Time Remaining</div>
                <div style={{ fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.4rem', color: timeLeft < 30 ? 'var(--color-danger)' : 'white' }}>
                  <FaHourglassHalf /> {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                </div>
              </div>
            </div>

            <div style={{ width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginBottom: 'var(--spacing-xl)', overflow: 'hidden' }}>
              <div style={{ 
                width: `${((currentQuestion + 1) / questions.length) * 100}%`, 
                height: '100%', 
                background: 'var(--gradient-primary)',
                transition: 'width 0.4s ease'
              }}></div>
            </div>

            <div style={{ marginBottom: 'var(--spacing-xxl)' }}>
              <span style={{ color: 'var(--color-accent-primary)', fontWeight: 'bold', fontSize: '0.9rem' }}>Q{currentQuestion + 1} OF {questions.length}</span>
              <h4 style={{ fontSize: '1.2rem', lineHeight: '1.4', marginTop: '0.5rem' }}>
                {questions[currentQuestion].question}
              </h4>
            </div>

            <div className="flex flex-col gap-md">
              {questions[currentQuestion].options.map((option, index) => (
                <button 
                  key={index} 
                  className={`btn ${selectedAnswer === option ? (option === questions[currentQuestion].answer ? 'btn-success' : 'btn-danger') : 'btn-outline'}`}
                  style={{ 
                    textAlign: 'left', 
                    padding: '1.1rem', 
                    width: '100%', 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    transition: 'all 0.2s ease'
                  }}
                  onClick={() => !selectedAnswer && handleAnswerClick(option)}
                >
                  <span>{option}</span>
                  {selectedAnswer === option && (option === questions[currentQuestion].answer ? <FaCheck /> : <FaTimes />)}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizModal;

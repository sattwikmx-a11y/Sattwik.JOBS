export const jobsData = [
  { 
    id: 1,
    title: 'Frontend Developer', 
    company: 'TechCorp Inc.', 
    type: 'Full-time', 
    location: 'Remote', 
    experience: '1-3 Yrs', 
    salary: '$80k - $120k', 
    postedAt: '2 days ago', 
    skills: ['React', 'JavaScript', 'CSS', 'Vite'],
    description: 'We are looking for a creative Frontend Developer to join our remote team...'
  },
  { 
    id: 2,
    title: 'Software Development Engineer', 
    company: 'Amazon', 
    type: 'Full-time', 
    location: 'Bengaluru', 
    experience: '0-2 Yrs', 
    salary: '₹25LPA - ₹40LPA', 
    postedAt: '1 day ago', 
    skills: ['DSA', 'Java', 'AWS', 'Spring Boot'],
    description: 'Amazon is hiring SDE-1s for its Prime Video team in Bengaluru...'
  },
  { 
    id: 3,
    title: 'Data Analyst', 
    company: 'DataMetrics', 
    type: 'Internship', 
    location: 'Pune', 
    experience: 'Fresher', 
    salary: '₹40k - ₹60k',
    postedAt: '5 hours ago', 
    skills: ['SQL', 'Python', 'Tableau', 'PowerBI'],
    description: 'Join our analytics team as an intern and work on real-world data problems.'
  },
  { 
    id: 4,
    title: 'Backend Engineer', 
    company: 'Netflix', 
    type: 'Full-time', 
    location: 'Remote', 
    experience: '3+ Yrs', 
    salary: '$120k - $160k', 
    postedAt: '3 days ago', 
    skills: ['Node.js', 'Microservices', 'MongoDB', 'Docker'],
    description: 'Help us scale Netflix infrastructure to support millions of concurrent users.'
  },
  { 
    id: 5,
    title: 'UI/UX Designer', 
    company: 'Creative Studio', 
    type: 'Contract', 
    location: 'Mumbai', 
    experience: '1-4 Yrs', 
    postedAt: '1 week ago', 
    skills: ['Figma', 'Prototyping', 'User Research', 'Sketch'],
    description: 'Seeking a freelance UI/UX designer for a 6-month contract project.'
  },
  { 
    id: 6,
    title: 'SDE Intern', 
    company: 'Google', 
    type: 'Internship', 
    location: 'Hyderabad', 
    experience: 'Fresher', 
    postedAt: 'Just now', 
    skills: ['C++', 'Algorithms', 'System Design'],
    description: 'Google STEP Internship for second-year computer science students.'
  },
  {
    id: 7,
    title: 'Full Stack Developer',
    company: 'Zomato',
    type: 'Full-time',
    location: 'Gurugram',
    experience: '2-5 Yrs',
    salary: '₹18LPA - ₹35LPA',
    postedAt: '4 days ago',
    skills: ['React', 'Node.js', 'PostgreSQL', 'Redis'],
    description: 'Join Zomato and help us revolutionize the food tech industry.'
  },
  {
    id: 8,
    title: 'Machine Learning Engineer',
    company: 'OpenAI',
    type: 'Full-time',
    location: 'Remote',
    experience: '4+ Yrs',
    salary: '$200k - $350k',
    postedAt: '12 hours ago',
    skills: ['PyTorch', 'Large Language Models', 'Distributed Systems'],
    description: 'Work on the cutting edge of AI research and deployment at OpenAI.'
  }
];

export const dsaTopicsData = [
  { 
    id: 1,
    name: 'Arrays & Hashing', 
    description: 'Master the fundamentals of array manipulation and hash maps.', 
    completedCount: 0, 
    totalQuestions: 15, 
    progress: 0, 
    locked: false,
    questions: [
      { id: 101, title: 'Two Sum', difficulty: 'Easy', status: 'Not Started' },
      { id: 102, title: 'Contains Duplicate', difficulty: 'Easy', status: 'Not Started' },
      { id: 103, title: 'Valid Anagram', difficulty: 'Easy', status: 'Not Started' },
      { id: 104, title: 'Top K Frequent Elements', difficulty: 'Medium', status: 'Not Started' }
    ]
  },
  { 
    id: 2,
    name: 'Two Pointers', 
    description: 'Learn optimization techniques using two pointers.', 
    completedCount: 0, 
    totalQuestions: 12, 
    locked: false,
    questions: [
      { id: 201, title: 'Valid Palindrome', difficulty: 'Easy', status: 'Not Started' },
      { id: 202, title: '3Sum', difficulty: 'Medium', status: 'Not Started' },
      { id: 203, title: 'Container With Most Water', difficulty: 'Medium', status: 'Not Started' }
    ]
  },
  { 
    id: 3,
    name: 'Sliding Window', 
    description: 'Find subarrays or sublists that satisfy certain conditions.', 
    completedCount: 0, 
    totalQuestions: 10, 
    locked: false,
    questions: [
      { id: 301, title: 'Best Time to Buy and Sell Stock', difficulty: 'Easy', status: 'Not Started' },
      { id: 302, title: 'Longest Substring Without Repeating Characters', difficulty: 'Medium', status: 'Not Started' }
    ]
  },
  { 
    id: 4,
    name: 'Stack', 
    description: 'LIFO data structure applications and parsing.', 
    completedCount: 0, 
    totalQuestions: 14, 
    locked: false,
    questions: [
      { id: 401, title: 'Valid Parentheses', difficulty: 'Easy', status: 'Not Started' },
      { id: 402, title: 'Min Stack', difficulty: 'Medium', status: 'Not Started' }
    ]
  },
  { 
    id: 5, 
    name: 'Binary Search', 
    description: 'Efficient searching algorithms in sorted collections.', 
    completedCount: 0, 
    totalQuestions: 10, 
    locked: false,
    questions: [
      { id: 501, title: 'Binary Search', difficulty: 'Easy', status: 'Not Started' },
      { id: 502, title: 'Search a 2D Matrix', difficulty: 'Medium', status: 'Not Started' }
    ]
  },
  { 
    id: 6, 
    name: 'Linked List', 
    description: 'Singly, doubly, and circular linked list manipulations.', 
    completedCount: 0, 
    totalQuestions: 15, 
    locked: false,
    questions: [
      { id: 601, title: 'Reverse Linked List', difficulty: 'Easy', status: 'Not Started' },
      { id: 602, title: 'Merge Two Sorted Lists', difficulty: 'Easy', status: 'Not Started' }
    ]
  },
  { 
    id: 7, 
    name: 'Trees', 
    description: 'Binary trees, BSTs, Traversals, and Lowest Common Ancestor.', 
    completedCount: 0, 
    totalQuestions: 20, 
    locked: false,
    questions: [
      { id: 701, title: 'Invert Binary Tree', difficulty: 'Easy', status: 'Not Started' },
      { id: 702, title: 'Maximum Depth of Binary Tree', difficulty: 'Easy', status: 'Not Started' },
      { id: 703, title: 'Diameter of Binary Tree', difficulty: 'Easy', status: 'Not Started' }
    ]
  },
  { 
    id: 8, 
    name: 'Dynamic Programming', 
    description: 'Advanced problem solving using memoization and tabulation.', 
    completedCount: 0, 
    totalQuestions: 25, 
    locked: false,
    questions: [
      { id: 801, title: 'Climbing Stairs', difficulty: 'Easy', status: 'Not Started' },
      { id: 802, title: 'Min Cost Climbing Stairs', difficulty: 'Easy', status: 'Not Started' }
    ]
  }
];

export const aptitudeData = [
  {
    id: 1,
    name: 'Quantitative Aptitude',
    description: 'Master number system, percentages, and algebraic problems.',
    completedCount: 0,
    totalQuestions: 150,
    topics: ['Number System', 'Percentage', 'Profit & Loss', 'Time & Work', 'Probability']
  },
  {
    id: 2,
    name: 'Logical Reasoning',
    description: 'Boost your analytical and deductive thinking skills.',
    completedCount: 0,
    totalQuestions: 100,
    topics: ['Syllogisms', 'Blood Relations', 'Seating Arrangements', 'Puzzles']
  },
  {
    id: 3,
    name: 'Verbal Ability',
    description: 'Improve your language and communication skills.',
    completedCount: 0,
    totalQuestions: 120,
    topics: ['Reading Comprehension', 'Grammar', 'Sentence Correction', 'Para-jumbles']
  }
];

export const technicalData = [
  {
    id: 1,
    name: 'Operating Systems',
    description: 'Processes, Memory Management, and File Systems.',
    completedCount: 0,
    totalQuestions: 50,
    topics: ['Process Scheduling', 'Deadlocks', 'Paging', 'Virtual Memory']
  },
  {
    id: 2,
    name: 'DBMS',
    description: 'Learn SQL, Normalization, and database architecture.',
    completedCount: 0,
    totalQuestions: 50,
    topics: ['SQL Queries', 'Normal Forms', 'ACID Properties', 'Indexing']
  },
  {
    id: 3,
    name: 'Computer Networks',
    description: 'Understanding how data flows through the internet.',
    completedCount: 0,
    totalQuestions: 60,
    locked: false,
    topics: ['OSI Model', 'TCP/UDP', 'Routing Algorithms', 'HTTP/HTTPS']
  }
];

export const companiesData = [
  {
    name: 'Google',
    description: 'Search, Ads, Cloud Computing, Software, and Hardware. Known for high bar in technical depth and Googlyness.',
    employees: '150k+',
    industry: 'Internet',
    rounds: ['Resume Screening', 'Phone Screen (DSA)', 'Onsite (3-4 DSA)', 'Googlyness (HR)']
  },
  {
    name: 'Amazon',
    description: 'E-commerce, Cloud, and AI. Heavily focuses on Leadership Principles in every round.',
    employees: '1M+',
    industry: 'E-commerce',
    rounds: ['Online Assessment', 'Phone Screen', 'Onsite (DSA + LPs)', 'Bar Raiser']
  },
  {
    name: 'Microsoft',
    description: 'Software, Consumer Electronics, and PCs. Focuses on technical excellence and problem-solving.',
    employees: '200k+',
    industry: 'Software',
    rounds: ['Online Assessment', 'Technical Screen', 'Onsite (3 DSA + System Design)', 'AA HR Round']
  },
  {
    name: 'TCS',
    description: 'Global leader in IT services, consulting, and business solutions.',
    employees: '600k+',
    industry: 'IT Services',
    rounds: ['NQT (Apti + Coding)', 'Technical Interview', 'Managerial', 'HR']
  },
  {
    name: 'Zomato',
    description: 'Indian multinational restaurant aggregator and food delivery company.',
    employees: '5k+',
    industry: 'Food Tech',
    rounds: ['Coding Test', 'Technical Round 1', 'Technical Round 2', 'Founders Round']
  },
  {
    name: 'Atlassian',
    description: 'Software company that develops products for software developers and project managers.',
    employees: '10k+',
    industry: 'Dev Tools',
    rounds: ['Online Test', 'Technical Phone Screen', 'Onsite (Coding + Values)', 'Management']
  }
];

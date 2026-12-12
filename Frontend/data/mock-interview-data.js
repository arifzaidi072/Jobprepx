/* ==========================================================================
   HireReady AI - AI Mock Interview Sample Data
   Purpose: Provide sample interview question banks tagged by Interview Type,
            Role, and Difficulty, along with keyword-matched follow-up
            prompts and suggested study topics for simulated demo reports.
   ========================================================================== */

(function () {
  'use strict';

  window.HireReady = window.HireReady || {};

  window.HireReady.mockInterviewData = {
    companies: ['Google', 'Amazon', 'Microsoft', 'TCS', 'Infosys'],
    roles: ['Java Developer', 'Software Developer', 'Data Analyst', 'ML Engineer'],
    types: ['Technical', 'HR', 'Behavioral', 'Mixed'],
    difficulties: ['Beginner', 'Intermediate', 'Advanced'],
    durations: [10, 15, 20, 30],

    questionBank: [
      /* --- Technical Questions --- */
      {
        id: 'mi-tech-1',
        type: 'Technical',
        roles: ['Java Developer', 'Software Developer'],
        difficulty: 'Beginner',
        prompt: 'Explain the core principles of Object-Oriented Programming and how you applied one of them in a recent project.',
        keywords: ['encapsulation', 'inheritance', 'polymorphism', 'abstraction', 'class', 'object', 'interface', 'project'],
        followUps: {
          default: 'How would you decide between using an abstract class and an interface in that design?',
          keywordMatch: {
            trigger: ['polymorphism', 'inheritance', 'interface'],
            question: 'Can you walk through an example of runtime polymorphism vs compile-time overloading from your code?'
          }
        },
        topicSuggestion: 'OOPs & SOLID Design Principles'
      },
      {
        id: 'mi-tech-2',
        type: 'Technical',
        roles: ['Java Developer'],
        difficulty: 'Intermediate',
        prompt: 'How does Java HashMap work internally, and what happens when multiple keys produce the same hash code?',
        keywords: ['bucket', 'hashcode', 'equals', 'collision', 'linked list', 'red-black', 'tree', 'o(1)', 'load factor'],
        followUps: {
          default: 'Why must you override both equals() and hashCode() together for custom key objects?',
          keywordMatch: {
            trigger: ['collision', 'tree', 'red-black'],
            question: 'At what bucket size does Java 8 convert a collision chain into a balanced tree, and why?'
          }
        },
        topicSuggestion: 'Java Collections & Hashing Internals'
      },
      {
        id: 'mi-tech-3',
        type: 'Technical',
        roles: ['Software Developer'],
        difficulty: 'Intermediate',
        prompt: 'How would you optimize a slow SQL query on a table with millions of rows?',
        keywords: ['index', 'b+ tree', 'explain', 'query plan', 'join', 'partition', 'select', 'cache', 'normalization'],
        followUps: {
          default: 'What trade-offs should you watch out for before adding multiple secondary indexes?',
          keywordMatch: {
            trigger: ['index', 'cache'],
            question: 'When could an index actually hurt write throughput or go unused by the query optimizer?'
          }
        },
        topicSuggestion: 'DBMS Indexing & SQL Query Optimization'
      },
      {
        id: 'mi-tech-4',
        type: 'Technical',
        roles: ['Data Analyst'],
        difficulty: 'Beginner',
        prompt: 'What is the difference between WHERE and HAVING in SQL, and when would you use a LEFT JOIN instead of an INNER JOIN?',
        keywords: ['where', 'having', 'group by', 'aggregate', 'left join', 'inner join', 'null', 'rows'],
        followUps: {
          default: 'How do you handle NULL values when computing averages or counts in an analytics report?',
          keywordMatch: {
            trigger: ['null', 'left join'],
            question: 'If you filter a right-table column in the WHERE clause after a LEFT JOIN, what happens to unmatched rows?'
          }
        },
        topicSuggestion: 'SQL Joins, Aggregations & Data Cleaning'
      },
      {
        id: 'mi-tech-5',
        type: 'Technical',
        roles: ['Data Analyst', 'ML Engineer'],
        difficulty: 'Intermediate',
        prompt: 'How do you detect and handle missing values, outliers, and class imbalance before building a predictive model?',
        keywords: ['imputation', 'median', 'mean', 'iqr', 'z-score', 'smote', 'oversampling', 'precision', 'recall', 'f1'],
        followUps: {
          default: 'Why is accuracy misleading on a 98%-to-2% imbalanced dataset, and which metrics would you report instead?',
          keywordMatch: {
            trigger: ['precision', 'recall', 'f1'],
            question: 'In a fraud detection pipeline, would you prioritize Precision or Recall, and why?'
          }
        },
        topicSuggestion: 'Feature Engineering & Evaluation Metrics'
      },
      {
        id: 'mi-tech-6',
        type: 'Technical',
        roles: ['ML Engineer'],
        difficulty: 'Advanced',
        prompt: 'Explain the bias-variance trade-off and how techniques like regularization, dropout, or cross-validation address overfitting.',
        keywords: ['bias', 'variance', 'overfitting', 'underfitting', 'l1', 'l2', 'ridge', 'lasso', 'dropout', 'cross-validation'],
        followUps: {
          default: 'How does L1 (Lasso) regularization differ from L2 (Ridge) in terms of feature selection?',
          keywordMatch: {
            trigger: ['dropout', 'cross-validation'],
            question: 'Why must data scaling or feature selection happen inside each cross-validation fold rather than on the full dataset?'
          }
        },
        topicSuggestion: 'Model Generalization & Regularization'
      },
      {
        id: 'mi-tech-7',
        type: 'Technical',
        roles: ['Java Developer', 'Software Developer', 'Data Analyst', 'ML Engineer'],
        difficulty: 'Advanced',
        prompt: 'Walk through how you would design a scalable API endpoint that stays responsive under sudden traffic spikes.',
        keywords: ['rate limit', 'cache', 'redis', 'load balancer', 'queue', 'async', 'database', 'latency', 'cdn', 'scaling'],
        followUps: {
          default: 'How would you prevent cascading failures if a downstream database slows down?',
          keywordMatch: {
            trigger: ['cache', 'redis'],
            question: 'What cache invalidation strategy would you choose so users do not see stale data?'
          }
        },
        topicSuggestion: 'System Design, Caching & Rate Limiting'
      },

      /* --- Behavioral & HR Questions --- */
      {
        id: 'mi-beh-1',
        type: 'Behavioral',
        roles: ['Java Developer', 'Software Developer', 'Data Analyst', 'ML Engineer'],
        difficulty: 'Beginner',
        prompt: 'Tell me about a challenging bug or technical obstacle you faced in a project and how you resolved it.',
        keywords: ['situation', 'task', 'action', 'result', 'debug', 'logs', 'root cause', 'fixed', 'learned', 'tested'],
        followUps: {
          default: 'What preventive check or test did you add so the same issue would not happen again?',
          keywordMatch: {
            trigger: ['team', 'teammate', 'mentor'],
            question: 'How did you communicate the impact and timeline to your teammates while debugging?'
          }
        },
        topicSuggestion: 'Structured STAR Storytelling & Debugging Mindset'
      },
      {
        id: 'mi-beh-2',
        type: 'Behavioral',
        roles: ['Java Developer', 'Software Developer', 'Data Analyst', 'ML Engineer'],
        difficulty: 'Intermediate',
        prompt: 'Describe a time when you disagreed with a teammate’s technical approach. How did you reach a decision?',
        keywords: ['listen', 'data', 'trade-off', 'compromise', 'prototype', 'benchmark', 'respect', 'team', 'outcome'],
        followUps: {
          default: 'Looking back, what would you do differently if a similar disagreement came up under a tight deadline?',
          keywordMatch: {
            trigger: ['data', 'benchmark'],
            question: 'How did you validate the winning option objectively with your team?'
          }
        },
        topicSuggestion: 'Collaboration & Conflict Resolution'
      },
      {
        id: 'mi-hr-1',
        type: 'HR',
        roles: ['Java Developer', 'Software Developer', 'Data Analyst', 'ML Engineer'],
        difficulty: 'Beginner',
        prompt: 'Introduce yourself and explain why you are excited about this role at our company.',
        keywords: ['background', 'skills', 'project', 'internship', 'impact', 'culture', 'product', 'learn', 'role'],
        followUps: {
          default: 'Which one project on your resume best proves you are ready for this role?',
          keywordMatch: {
            trigger: ['project', 'internship'],
            question: 'What was your individual ownership in that project compared to the rest of the team?'
          }
        },
        topicSuggestion: 'Personal Pitch & Company Alignment'
      },
      {
        id: 'mi-hr-2',
        type: 'HR',
        roles: ['Java Developer', 'Software Developer', 'Data Analyst', 'ML Engineer'],
        difficulty: 'Intermediate',
        prompt: 'How do you prioritize competing deadlines when multiple tasks or exams overlap?',
        keywords: ['priority', 'deadline', 'impact', 'schedule', 'break down', 'communicate', 'focus', 'deliver'],
        followUps: {
          default: 'Can you share a specific example where you had to negotiate or adjust expectations early?',
          keywordMatch: {
            trigger: ['communicate', 'schedule'],
            question: 'What tools or daily habits keep you consistent when workload spikes?'
          }
        },
        topicSuggestion: 'Time Management & Ownership'
      }
    ]
  };
})();

/* ==========================================================================
   HireReady AI - Resume Analyzer Sample & Role Data
   Purpose: Store target role skill matrices, sample resume text for quick
            demo testing, actionable feedback templates, project ideas, and
            sample improved resume bullet points.
   ========================================================================== */

(function () {
  'use strict';

  window.HireReady = window.HireReady || {};

  window.HireReady.resumeData = {
    skillDictionary: [
      'Java', 'Python', 'C++', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'React',
      'Spring Boot', 'Node.js', 'SQL', 'MySQL', 'PostgreSQL', 'MongoDB', 'Git',
      'Docker', 'AWS', 'REST API', 'OOP', 'DSA', 'Data Structures', 'Algorithms',
      'Machine Learning', 'Deep Learning', 'Pandas', 'NumPy', 'Scikit-Learn',
      'TensorFlow', 'PyTorch', 'Power BI', 'Tableau', 'Excel', 'Statistics',
      'Flask', 'Django', 'FastAPI', 'JUnit', 'Hibernate', 'Linux'
    ],

    roles: {
      'Java Developer': {
        requiredSkills: ['Java', 'Spring Boot', 'SQL', 'OOP', 'DSA', 'REST API', 'Git', 'Hibernate'],
        suggestedProjects: [
          'Microservice E-Commerce Order API using Java Spring Boot & PostgreSQL',
          'Role-Based Placement Tracker with Spring Security & JWT Authentication'
        ],
        learnNext: ['Spring Boot', 'Hibernate / JPA', 'Microservices & JUnit Testing']
      },
      'Software Developer': {
        requiredSkills: ['Java', 'Python', 'JavaScript', 'DSA', 'SQL', 'Git', 'REST API', 'OOP'],
        suggestedProjects: [
          'Real-Time Collaborative Code Pad with WebSockets & Rate Limiting',
          'Full-Stack Placement Prep Analytics Portal with Caching & Clean Architecture'
        ],
        learnNext: ['System Design Basics', 'Docker Containers', 'Automated Unit & Integration Tests']
      },
      'Data Analyst': {
        requiredSkills: ['SQL', 'Python', 'Excel', 'Power BI', 'Tableau', 'Statistics', 'Pandas', 'Data Structures'],
        suggestedProjects: [
          'Campus Hiring Funnel & Offer Conversion Dashboard in Power BI + SQL',
          'E-Commerce Customer Churn Cohort Analysis using Python & Pandas'
        ],
        learnNext: ['Window Functions in SQL', 'Power BI DAX Measures', 'A/B Hypothesis Testing']
      },
      'ML Engineer': {
        requiredSkills: ['Python', 'Machine Learning', 'Deep Learning', 'Pandas', 'NumPy', 'Scikit-Learn', 'TensorFlow', 'SQL'],
        suggestedProjects: [
          'End-to-End Resume Skill Matcher & RAG Career Assistant with FastAPI',
          'Fraud Detection Pipeline handling Class Imbalance with XGBoost & SHAP'
        ],
        learnNext: ['FastAPI Model Serving', 'Docker & MLflow Tracking', 'Transformer Fine-Tuning']
      },
      'Python Developer': {
        requiredSkills: ['Python', 'Django', 'Flask', 'FastAPI', 'SQL', 'REST API', 'Git', 'Docker'],
        suggestedProjects: [
          'Asynchronous Task Queue & REST Backend using FastAPI, Redis & PostgreSQL',
          'Automated Resume Keyword Parser & Scoring CLI/API in Python'
        ],
        learnNext: ['FastAPI Async Patterns', 'Pytest Automated Testing', 'Docker Compose Deployment']
      }
    },

    sampleResumeText: [
      'AARAV SHARMA',
      'B.Tech Computer Science & Engineering | CGPA: 8.4/10 (2022 - 2026)',
      'Skills: Java, Python, JavaScript, HTML, CSS, SQL, MySQL, Git, OOP, Data Structures, REST API',
      'Experience: Software Engineering Intern at TechNova Solutions (May 2025 - Jul 2025) - Built backend REST endpoints and optimized SQL queries.',
      'Projects:',
      '1. HireReady AI Placement Platform - Designed responsive aptitude & coding practice interfaces using HTML5, CSS3, and JavaScript.',
      '2. Smart Expense Tracker - Built a CRUD web application using Java, MySQL, and REST API.',
      'Certifications: AWS Cloud Practitioner Essentials, NPTEL Data Structures and Algorithms'
    ].join('\n'),

    sampleImprovedBullets: [
      {
        before: 'Worked on backend APIs for the student portal project.',
        after: 'Engineered 6 RESTful APIs in Java Spring Boot & PostgreSQL, reducing average query latency by 35% through composite indexing.'
      },
      {
        before: 'Made a machine learning model to predict house prices.',
        after: 'Trained an XGBoost regression pipeline on 14,000+ records using Scikit-Learn, cutting RMSE by 18% via feature engineering.'
      },
      {
        before: 'Built a dashboard using SQL and Excel.',
        after: 'Automated weekly placement-funnel KPI reporting across 120+ companies using SQL window functions and interactive Power BI visuals.'
      }
    ]
  };
})();

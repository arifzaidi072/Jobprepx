/* ==========================================================================
   HireReady AI - Student Dashboard Dummy Data
   Purpose: Store mock dashboard metrics, learning tracks, recommendations,
            placement goals, recent activity, notifications, and chart series.
            Separated from UI logic so it can be replaced by API calls later.
   ========================================================================== */

(function () {
  'use strict';

  window.HireReady = window.HireReady || {};

  window.HireReady.dashboardData = {
    student: {
      name: 'Student',
      initials: 'ST',
      targetRole: 'Software Development Engineer'
    },

    stats: {
      overallProgress: 72,
      questionsSolved: 348,
      mockInterviews: 12,
      currentStreak: 14
    },

    progressChart: {
      weekly: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        readiness: [54, 58, 61, 65, 68, 70, 72],
        questions: [18, 24, 15, 30, 27, 36, 29]
      },
      monthly: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        readiness: [42, 53, 64, 72],
        questions: [64, 82, 95, 107]
      }
    },

    continueLearning: [
      {
        title: 'Dynamic Programming Patterns',
        category: 'DSA & Coding',
        progress: 68,
        meta: '17 of 25 problems completed'
      },
      {
        title: 'Probability & Permutations Sprint',
        category: 'Aptitude Practice',
        progress: 80,
        meta: '4 of 5 timed sets finished'
      },
      {
        title: 'DBMS Normalization & Indexing',
        category: 'Technical Preparation',
        progress: 55,
        meta: '6 of 11 core topics reviewed'
      }
    ],

    recommendedForYou: [
      {
        badge: 'High Priority',
        title: 'Practice Tree BFS & DFS',
        reason: 'Boosts your technical round readiness for product companies.',
        actionLabel: 'Start Practice'
      },
      {
        badge: 'AI Insight',
        title: 'Take a 15-Min HR Mock Interview',
        reason: 'Improve confidence score on behavioral STAR responses.',
        actionLabel: 'Launch Mock'
      },
      {
        badge: 'Company Track',
        title: 'Amazon SDE Online Assessment Kit',
        reason: 'Matches your target Software Development Engineer path.',
        actionLabel: 'Open Track'
      }
    ],

    upcomingGoals: [
      {
        id: 'goal-1',
        title: 'Complete 20 Graph & Tree Problems',
        due: 'Due in 3 days',
        completed: false
      },
      {
        id: 'goal-2',
        title: 'Score 85%+ in Quantitative Mock #5',
        due: 'Due Friday',
        completed: true
      },
      {
        id: 'goal-3',
        title: 'Upload & Optimize Resume for ATS',
        due: 'Due Sunday',
        completed: false
      },
      {
        id: 'goal-4',
        title: 'Finish OS Deadlocks & Concurrency Quiz',
        due: 'Next Monday',
        completed: false
      }
    ],

    recentActivity: [
      {
        type: 'DSA',
        title: 'Solved "Merge Intervals" (Medium)',
        time: '2 hours ago',
        score: '100% Optimal'
      },
      {
        type: 'Mock',
        title: 'Completed AI Technical Interview #12',
        time: 'Yesterday',
        score: '84 / 100'
      },
      {
        type: 'Aptitude',
        title: 'Finished Logical Reasoning Drill',
        time: '2 days ago',
        score: '18 / 20 Correct'
      },
      {
        type: 'Resume',
        title: 'Scanned Resume Keywords with AI',
        time: '3 days ago',
        score: 'ATS Score: 78'
      }
    ],

    notifications: [
      {
        title: '14-Day Streak Unlocked!',
        time: 'Just now'
      },
      {
        title: 'New Google SDE Prep Pack added',
        time: '3 hours ago'
      },
      {
        title: 'AI Mock #12 feedback report ready',
        time: 'Yesterday'
      }
    ]
  };
})();

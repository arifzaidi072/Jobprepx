/* ==========================================================================
   HireReady AI - Aptitude Practice Dummy Data
   Purpose: Store the 4 aptitude categories and 24 sample questions (6 per
            category across Easy, Medium, and Hard difficulty levels) with
            4 options, correct index, and step-by-step explanations.
   ========================================================================== */

(function () {
  'use strict';

  window.HireReady = window.HireReady || {};

  window.HireReady.aptitudeData = {
    categories: [
      {
        id: 'quant',
        name: 'Quantitative Aptitude',
        icon: '∑',
        accent: 'linear-gradient(135deg, #a855f7, #3b82f6)',
        description: 'Speed, percentages, probability, work & time, and profit/loss.',
        defaultDifficulty: 'Easy • Medium • Hard',
        timePerQuestionSec: 60,
        questions: [
          {
            id: 'q-1',
            difficulty: 'Easy',
            prompt: 'A train 150 m long passes a pole in 15 seconds. What is its speed in km/h?',
            options: ['32 km/h', '36 km/h', '40 km/h', '45 km/h'],
            correctIndex: 1,
            explanation: 'Speed = 150 / 15 = 10 m/s. Converting to km/h: 10 × (18 / 5) = 36 km/h.'
          },
          {
            id: 'q-2',
            difficulty: 'Easy',
            prompt: 'If 20% of a number is 45, what is 40% of the same number?',
            options: ['75', '80', '90', '105'],
            correctIndex: 2,
            explanation: '40% is double 20%, so 40% of the number = 2 × 45 = 90.'
          },
          {
            id: 'q-3',
            difficulty: 'Medium',
            prompt: 'A sum of ₹5,000 is invested at 10% p.a. compound interest for 2 years. What is the compound interest earned?',
            options: ['₹1,000', '₹1,050', '₹1,100', '₹1,250'],
            correctIndex: 1,
            explanation: 'Amount = 5000 × (1.1)² = ₹6,050. Compound Interest = 6050 - 5000 = ₹1,050.'
          },
          {
            id: 'q-4',
            difficulty: 'Medium',
            prompt: 'A can finish a task in 12 days and B can finish it in 18 days. Working together, how many days will they take?',
            options: ['6.5 days', '7.2 days', '8.0 days', '9.0 days'],
            correctIndex: 1,
            explanation: 'Combined 1-day work = 1/12 + 1/18 = 5/36. Total time = 36 / 5 = 7.2 days.'
          },
          {
            id: 'q-5',
            difficulty: 'Hard',
            prompt: 'Two fair dice are thrown simultaneously. What is the probability of getting a sum greater than 9?',
            options: ['1/6', '1/9', '5/36', '7/36'],
            correctIndex: 0,
            explanation: 'Favorable pairs (sum 10, 11, 12): (4,6), (5,5), (6,4), (5,6), (6,5), (6,6) = 6 out of 36 = 1/6.'
          },
          {
            id: 'q-6',
            difficulty: 'Hard',
            prompt: 'A shopkeeper marks an item 40% above cost price and offers a 25% discount. What is the net profit percentage?',
            options: ['5%', '10%', '12%', '15%'],
            correctIndex: 0,
            explanation: 'Let CP = 100. Marked Price = 140. Selling Price = 140 × 0.75 = 105. Profit = 5%.'
          }
        ]
      },

      {
        id: 'logical',
        name: 'Logical Reasoning',
        icon: '⚡',
        accent: 'linear-gradient(135deg, #6366f1, #22d3ee)',
        description: 'Number series, coding-decoding, blood relations, directions & syllogisms.',
        defaultDifficulty: 'Easy • Medium • Hard',
        timePerQuestionSec: 60,
        questions: [
          {
            id: 'l-1',
            difficulty: 'Easy',
            prompt: 'Find the next number in the series: 5, 11, 23, 47, 95, ?',
            options: ['189', '190', '191', '193'],
            correctIndex: 2,
            explanation: 'Each term follows (previous × 2) + 1. Therefore, 95 × 2 + 1 = 191.'
          },
          {
            id: 'l-2',
            difficulty: 'Easy',
            prompt: 'If CLOUD is coded as DMPVE, how is SPARK coded in that language?',
            options: ['TQBSL', 'TRBSL', 'TQBSK', 'SPBSL'],
            correctIndex: 0,
            explanation: 'Each letter shifts +1 forward in the alphabet: S→T, P→Q, A→B, R→S, K→L = TQBSL.'
          },
          {
            id: 'l-3',
            difficulty: 'Medium',
            prompt: 'Pointing to a photograph, Maya said, "He is the only son of my mother\'s father." How is he related to Maya?',
            options: ['Brother', 'Maternal Uncle', 'Father', 'Cousin'],
            correctIndex: 1,
            explanation: 'Maya\'s mother\'s father is her maternal grandfather; his only son is Maya\'s maternal uncle.'
          },
          {
            id: 'l-4',
            difficulty: 'Medium',
            prompt: 'A person walks 10 m North, turns Right and walks 15 m, then turns Right and walks 10 m. Where is he from the start?',
            options: ['15 m West', '15 m East', '10 m East', '25 m North'],
            correctIndex: 1,
            explanation: 'Walking 10 m North and later 10 m South cancels vertical displacement, leaving him 15 m East.'
          },
          {
            id: 'l-5',
            difficulty: 'Hard',
            prompt: 'Statements: All routers are switches. Some switches are hubs. Conclusions: I. Some routers are hubs. II. Some hubs are switches.',
            options: [
              'Only Conclusion I follows',
              'Only Conclusion II follows',
              'Both I and II follow',
              'Neither I nor II follows'
            ],
            correctIndex: 1,
            explanation: '"Some switches are hubs" directly implies "Some hubs are switches" (II). Routers and hubs need not overlap.'
          },
          {
            id: 'l-6',
            difficulty: 'Hard',
            prompt: 'Five friends A, B, C, D, E sit in a row facing North. C is in the middle, A is immediately left of C, E is at the extreme right, and B is not next to C. Who sits at the extreme left?',
            options: ['A', 'B', 'D', 'E'],
            correctIndex: 1,
            explanation: 'Seats 1–5: _, A, C, _, E. Since B cannot sit next to C (seat 4), B must sit at seat 1 (extreme left).'
          }
        ]
      },

      {
        id: 'verbal',
        name: 'Verbal Ability',
        icon: 'Aa',
        accent: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
        description: 'Synonyms, antonyms, grammar correction, analogies & vocabulary.',
        defaultDifficulty: 'Easy • Medium • Hard',
        timePerQuestionSec: 45,
        questions: [
          {
            id: 'v-1',
            difficulty: 'Easy',
            prompt: 'Choose the synonym closest in meaning to RESILIENT:',
            options: ['Fragile', 'Adaptable', 'Indifferent', 'Rigid'],
            correctIndex: 1,
            explanation: 'Resilient means able to recover quickly from difficulties, which aligns closely with adaptable.'
          },
          {
            id: 'v-2',
            difficulty: 'Easy',
            prompt: 'Fill in the blank: "Neither the manager nor the developers ___ aware of the server outage."',
            options: ['was', 'were', 'is', 'has been'],
            correctIndex: 1,
            explanation: 'With "neither...nor", the verb agrees with the nearer subject ("developers", plural), so "were" is correct.'
          },
          {
            id: 'v-3',
            difficulty: 'Medium',
            prompt: 'Choose the antonym of MITIGATE:',
            options: ['Alleviate', 'Aggravate', 'Moderate', 'Pacify'],
            correctIndex: 1,
            explanation: 'Mitigate means to make less severe; its opposite is aggravate (to make worse).'
          },
          {
            id: 'v-4',
            difficulty: 'Medium',
            prompt: 'Identify the grammatically correct sentence:',
            options: [
              'Each of the candidates have submitted their resume.',
              'Each of the candidates has submitted their resume.',
              'Each of the candidate have submitted resumes.',
              'Each of the candidates are submitting resumes.'
            ],
            correctIndex: 1,
            explanation: '"Each" is singular and requires the singular verb "has".'
          },
          {
            id: 'v-5',
            difficulty: 'Hard',
            prompt: 'Complete the analogy: EPHEMERAL : PERMANENT :: OPAQUE : ?',
            options: ['Dark', 'Transparent', 'Dense', 'Obscure'],
            correctIndex: 1,
            explanation: 'Ephemeral and permanent are antonyms; likewise, the antonym of opaque is transparent.'
          },
          {
            id: 'v-6',
            difficulty: 'Hard',
            prompt: 'Select the one-word substitution for: "A speech delivered without prior preparation."',
            options: ['Monologue', 'Extempore', 'Epilogue', 'Soliloquy'],
            correctIndex: 1,
            explanation: 'An extempore speech is spoken or performed without prior preparation.'
          }
        ]
      },

      {
        id: 'di',
        name: 'Data Interpretation',
        icon: '◔',
        accent: 'linear-gradient(135deg, #3b82f6, #22d3ee)',
        description: 'Averages, percentage growth, pie-chart angles, funnels & ratios.',
        defaultDifficulty: 'Easy • Medium • Hard',
        timePerQuestionSec: 75,
        questions: [
          {
            id: 'd-1',
            difficulty: 'Easy',
            prompt: 'A student scores 70, 80, 90, and 80 across 4 mock tests. What is the average score?',
            options: ['78', '80', '82', '85'],
            correctIndex: 1,
            explanation: 'Total = 70 + 80 + 90 + 80 = 320. Average = 320 / 4 = 80.'
          },
          {
            id: 'd-2',
            difficulty: 'Easy',
            prompt: 'In a placement drive of 200 students, 35% were placed in Product roles and the rest in Service roles. How many got Service roles?',
            options: ['70', '120', '130', '140'],
            correctIndex: 2,
            explanation: 'Service percentage = 100% - 35% = 65%. 65% of 200 = 130 students.'
          },
          {
            id: 'd-3',
            difficulty: 'Medium',
            prompt: 'Company A\'s hiring grew from 400 offers in 2024 to 500 offers in 2025. What is the percentage increase?',
            options: ['20%', '22.5%', '25%', '30%'],
            correctIndex: 2,
            explanation: 'Percentage increase = ((500 - 400) / 400) × 100 = 25%.'
          },
          {
            id: 'd-4',
            difficulty: 'Medium',
            prompt: 'A pie chart splits prep hours: DSA (40%), Aptitude (25%), CS Core (20%), Mocks (15%). What central angle represents Aptitude?',
            options: ['72°', '80°', '90°', '108°'],
            correctIndex: 2,
            explanation: 'A full circle is 360°. 25% of 360° = 0.25 × 360° = 90°.'
          },
          {
            id: 'd-5',
            difficulty: 'Hard',
            prompt: 'Out of 600 applicants, 60% cleared Round 1. Of those, 25% cleared Round 2, and 50% of Round 2 qualifiers received offers. How many received offers?',
            options: ['45', '60', '75', '90'],
            correctIndex: 0,
            explanation: 'Round 1 = 600 × 0.60 = 360. Round 2 = 360 × 0.25 = 90. Final offers = 90 × 0.50 = 45.'
          },
          {
            id: 'd-6',
            difficulty: 'Hard',
            prompt: 'In Q1, Q2, and Q3, students solved 1,200, 1,500, and 1,800 questions respectively. What is the ratio of Q1 to (Q2 + Q3)?',
            options: ['4 : 11', '3 : 8', '2 : 5', '5 : 11'],
            correctIndex: 0,
            explanation: 'Q1 = 1200, Q2 + Q3 = 3300. Dividing both by 300 gives 4 : 11.'
          }
        ]
      }
    ]
  };
})();

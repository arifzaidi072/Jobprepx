/* ==========================================================================
   HireReady AI - Company Preparation Dummy Data
   Purpose: Provide realistic dummy data for 8 target companies (Product-Based
            and Service-Based) including Overview, Eligibility, Selection
            Process, and categorized preparation questions.
   ========================================================================== */

(function () {
  'use strict';

  window.HireReady = window.HireReady || {};

  window.HireReady.companiesData = [
    {
      id: 'google',
      name: 'Google',
      shortCode: 'G',
      accent: 'linear-gradient(135deg, #a855f7, #3b82f6)',
      type: 'product',
      typeLabel: 'Product-Based',
      tagline: 'Algorithms, system thinking & Googleyness',
      categories: ['Aptitude', 'Technical', 'DSA & Coding', 'Interview'],
      overview: {
        summary:
          'Google evaluates deep algorithmic problem-solving, clean code quality, and collaborative engineering mindset across search, cloud, and AI product teams.',
        roles: 'Software Engineer (SWE), STEP Intern, Associate Product Manager',
        focusAreas: 'Graphs, Dynamic Programming, Clean Code, Behavioral Alignment'
      },
      eligibility: [
        'B.E. / B.Tech / M.Tech / MCA in CS, IT, or circuit branches',
        'Strong foundational coding proficiency in C++, Java, Python, or Go',
        'No active backlogs at the time of final onboarding',
        '7.0+ CGPA recommended for campus drives (flexible for off-campus)'
      ],
      selectionProcess: [
        { round: 'Round 1', title: 'Online Coding Assessment', duration: '90 mins', details: '2 medium-to-hard DSA problems testing optimal time/space complexity.' },
        { round: 'Round 2', title: 'Technical Phone / Virtual Screen', duration: '45 mins', details: 'Live coding in a shared doc with edge-case analysis.' },
        { round: 'Round 3', title: 'Onsite DSA Rounds (2–3)', duration: '45 mins each', details: 'Trees, graphs, greedy, DP, and code optimization.' },
        { round: 'Round 4', title: 'Googleyness & Leadership', duration: '45 mins', details: 'Teamwork, ambiguity handling, and ethical engineering scenarios.' }
      ],
      questions: {
        aptitude: [
          {
            id: 'g-apt-1',
            prompt: 'A fair die is rolled twice. What is the probability that the sum of the two numbers is 9?',
            answer: '1/9 (Favorable outcomes: (3,6), (4,5), (5,4), (6,3) = 4 out of 36).'
          },
          {
            id: 'g-apt-2',
            prompt: 'If 8 servers process 800 requests in 10 seconds, how many requests can 12 servers process in 15 seconds?',
            answer: '1,800 requests (Rate per server = 10 req/sec; 12 × 10 × 15 = 1,800).'
          },
          {
            id: 'g-apt-3',
            prompt: 'Find the missing term in the series: 3, 9, 21, 45, 93, ?',
            answer: '189 (Each step follows: previous × 2 + 3).'
          }
        ],
        technical: [
          {
            id: 'g-tech-1',
            prompt: 'How does an LRU Cache achieve O(1) average time complexity for both get and put?',
            answer: 'Combine a Hash Map (for O(1) key lookup) with a Doubly Linked List (for O(1) node insertion, removal, and recency ordering).'
          },
          {
            id: 'g-tech-2',
            prompt: 'What is the difference between a process and a thread in an operating system?',
            answer: 'Processes have isolated virtual memory spaces; threads within the same process share heap/code memory while maintaining separate stacks and registers.'
          },
          {
            id: 'g-tech-3',
            prompt: 'Why are B+ Trees preferred over Binary Search Trees for database indexing?',
            answer: 'B+ Trees have high fan-out, reducing tree height and disk I/O reads, and link leaf nodes sequentially for fast range queries.'
          }
        ],
        dsa: [
          {
            id: 'g-dsa-1',
            prompt: 'Word Ladder — Find the shortest transformation sequence length from beginWord to endWord.',
            meta: 'Hard • Graphs / BFS',
            answer: 'Use Breadth-First Search (BFS) with wildcard pattern buckets (e.g., h*t) to explore shortest-path transitions level by level.'
          },
          {
            id: 'g-dsa-2',
            prompt: 'Merge Intervals — Merge all overlapping intervals in a collection.',
            meta: 'Medium • Sorting / Intervals',
            answer: 'Sort intervals by start time in O(n log n), then scan once comparing current.start against merged.back().end.'
          },
          {
            id: 'g-dsa-3',
            prompt: 'Course Schedule — Determine if you can finish all courses given prerequisite pairs.',
            meta: 'Medium • Topological Sort',
            answer: 'Model prerequisites as a directed graph and detect cycles using Kahn’s BFS algorithm (indegree array) or 3-color DFS.'
          }
        ],
        interview: [
          {
            id: 'g-int-1',
            prompt: 'Tell me about a time you solved an ambiguous technical problem without clear requirements.',
            answer: 'Use STAR: clarify constraints you identified, trade-offs you documented, and how you validated your solution with peers.'
          },
          {
            id: 'g-int-2',
            prompt: 'How do you handle a code review disagreement with a senior teammate?',
            answer: 'Focus on objective benchmarks, maintainability, and data rather than personal preference; stay open to better alternatives.'
          },
          {
            id: 'g-int-3',
            prompt: 'What happens under the hood when you type a URL into a browser and press Enter?',
            answer: 'Cover DNS lookup, TCP/TLS handshake, HTTP request, load balancer/server response, and browser DOM/CSSOM rendering.'
          }
        ]
      }
    },

    {
      id: 'amazon',
      name: 'Amazon',
      shortCode: 'A',
      accent: 'linear-gradient(135deg, #6366f1, #22d3ee)',
      type: 'product',
      typeLabel: 'Product-Based',
      tagline: 'Leadership Principles & scalable DSA',
      categories: ['Aptitude', 'Technical', 'DSA & Coding', 'Interview'],
      overview: {
        summary:
          'Amazon places equal weight on strong data-structure problem solving and behavioral alignment with its 16 Leadership Principles.',
        roles: 'SDE-1, Cloud Support Associate, Business Intelligence Engineer',
        focusAreas: 'Trees, Sliding Window, OOP Design, Leadership Principles'
      },
      eligibility: [
        'B.E. / B.Tech / M.Tech / MCA (CS, IT, ECE, EEE preferred)',
        '6.5+ CGPA or 65% across academics (varies by campus drive)',
        'No current backlogs at the time of assessment',
        'Strong proficiency in at least one OOP language'
      ],
      selectionProcess: [
        { round: 'Round 1', title: 'Online Assessment (OA)', duration: '105 mins', details: '2 DSA coding problems + Work Style & Leadership simulation.' },
        { round: 'Round 2', title: 'Technical Interview 1', duration: '60 mins', details: '2 coding problems + 1–2 Leadership Principle questions.' },
        { round: 'Round 3', title: 'Technical Interview 2', duration: '60 mins', details: 'DSA + Low-Level Design (LLD) & CS fundamentals.' },
        { round: 'Round 4', title: 'Bar Raiser Round', duration: '60 mins', details: 'Deep behavioral evaluation + system edge-case problem solving.' }
      ],
      questions: {
        aptitude: [
          {
            id: 'a-apt-1',
            prompt: 'A warehouse packs 240 boxes in 4 hours with 6 workers. How many workers are needed to pack 360 boxes in 3 hours?',
            answer: '12 workers (Rate = 10 boxes/worker/hour; 360 / (10 × 3) = 12).'
          },
          {
            id: 'a-apt-2',
            prompt: 'A product price increases by 20% and then decreases by 20%. What is the net percentage change?',
            answer: '4% decrease (100 → 120 → 96).'
          },
          {
            id: 'a-apt-3',
            prompt: 'Two trains 180m and 120m long run toward each other at 54 km/h and 36 km/h. How long until they completely cross?',
            answer: '12 seconds (Total distance = 300m, relative speed = 90 km/h = 25 m/s).'
          }
        ],
        technical: [
          {
            id: 'a-tech-1',
            prompt: 'Explain the SOLID principles in Object-Oriented Design.',
            answer: 'Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, and Dependency Inversion.'
          },
          {
            id: 'a-tech-2',
            prompt: 'What is database sharding and when should you use it?',
            answer: 'Horizontal partitioning of data across multiple database instances to scale write throughput and storage beyond a single node.'
          },
          {
            id: 'a-tech-3',
            prompt: 'Compare TCP and UDP for distributed microservices.',
            answer: 'TCP guarantees ordered, reliable delivery with handshake overhead; UDP is connectionless and faster for real-time telemetry or media.'
          }
        ],
        dsa: [
          {
            id: 'a-dsa-1',
            prompt: 'Rotting Oranges — Find minimum minutes until no fresh orange remains.',
            meta: 'Medium • Multi-Source BFS',
            answer: 'Push all initially rotten oranges into a queue and run level-order BFS, decrementing the fresh count.'
          },
          {
            id: 'a-dsa-2',
            prompt: 'K Closest Points to Origin — Return the k closest points to (0, 0).',
            meta: 'Medium • Heap / Quickselect',
            answer: 'Maintain a max-heap of size k keyed by squared Euclidean distance for O(n log k) time.'
          },
          {
            id: 'a-dsa-3',
            prompt: 'LRU Cache — Design a data structure with O(1) get and put.',
            meta: 'Medium • HashMap + Doubly Linked List',
            answer: 'Store node references in a HashMap and move accessed nodes to the head of a doubly linked list.'
          }
        ],
        interview: [
          {
            id: 'a-int-1',
            prompt: 'Describe a time you took ownership of a critical issue outside your assigned scope.',
            answer: 'Highlight Amazon’s Ownership & Bias for Action principles with measurable outcome metrics.'
          },
          {
            id: 'a-int-2',
            prompt: 'Tell me about a time you had to deliver a project under a tight deadline with trade-offs.',
            answer: 'Explain how you prioritized customer impact, documented technical debt, and followed up afterward.'
          },
          {
            id: 'a-int-3',
            prompt: 'How would you design an online parking lot system?',
            answer: 'Define core classes (ParkingLot, Level, Spot, Vehicle, Ticket), entry/exit strategy, and thread-safe spot allocation.'
          }
        ]
      }
    },

    {
      id: 'microsoft',
      name: 'Microsoft',
      shortCode: 'M',
      accent: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
      type: 'product',
      typeLabel: 'Product-Based',
      tagline: 'Core CS depth & structured coding',
      categories: ['Aptitude', 'Technical', 'DSA & Coding', 'Interview'],
      overview: {
        summary:
          'Microsoft looks for well-rounded engineers with solid CS fundamentals, clean modular code, and growth-mindset problem solving.',
        roles: 'Software Engineer (SWE), Explore Intern, Data & Applied Scientist',
        focusAreas: 'Strings, Linked Lists, Trees, OS/Networking, System Design'
      },
      eligibility: [
        'B.Tech / M.Tech / Dual Degree in CS, IT, ECE, or related disciplines',
        'Minimum 7.0 CGPA (70%) with no pending backlogs',
        'Consistent academic record and coding fundamentals'
      ],
      selectionProcess: [
        { round: 'Round 1', title: 'Codility Online Test', duration: '90 mins', details: '2–3 coding problems focusing on correctness and edge cases.' },
        { round: 'Round 2', title: 'Technical Round 1', duration: '45 mins', details: 'Live DSA problem solving + project walkthrough.' },
        { round: 'Round 3', title: 'Technical Round 2', duration: '45 mins', details: 'CS fundamentals (OS, DBMS) + system design basics.' },
        { round: 'Round 4', title: 'AA (As Appropriate) / Hiring Manager', duration: '45 mins', details: 'Design thinking, culture fit, and engineering ownership.' }
      ],
      questions: {
        aptitude: [
          {
            id: 'm-apt-1',
            prompt: 'A clock shows 3:15. What is the acute angle between the hour and minute hands?',
            answer: '7.5 degrees (Minute hand at 90°, hour hand at 97.5°).'
          },
          {
            id: 'm-apt-2',
            prompt: 'In a class of 60 students, 35 play cricket, 25 play football, and 10 play both. How many play neither?',
            answer: '10 students (35 + 25 - 10 = 50 play at least one; 60 - 50 = 10).'
          },
          {
            id: 'm-apt-3',
            prompt: 'If A can finish a task in 12 days and B in 18 days, how long together?',
            answer: '7.2 days (Combined rate = 1/12 + 1/18 = 5/36).'
          }
        ],
        technical: [
          {
            id: 'm-tech-1',
            prompt: 'Explain deadlock and the 4 Coffman conditions required for it to occur.',
            answer: 'Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. Breaking any one prevents deadlock.'
          },
          {
            id: 'm-tech-2',
            prompt: 'What is the difference between clustered and non-clustered indexes in SQL?',
            answer: 'A clustered index sorts and stores the actual table rows (1 per table); a non-clustered index stores pointers to rows.'
          },
          {
            id: 'm-tech-3',
            prompt: 'What happens during garbage collection in managed runtimes like .NET or JVM?',
            answer: 'Reachability analysis (mark-and-sweep / generational collection) frees heap objects no longer referenced from root pointers.'
          }
        ],
        dsa: [
          {
            id: 'm-dsa-1',
            prompt: 'Reverse Nodes in k-Group in a Singly Linked List.',
            meta: 'Hard • Linked List',
            answer: 'Check if k nodes remain, reverse pointers in-place for the group, and recursively/iteratively connect to the next group.'
          },
          {
            id: 'm-dsa-2',
            prompt: 'Lowest Common Ancestor of a Binary Tree.',
            meta: 'Medium • Binary Tree / Recursion',
            answer: 'Return root if it equals p or q; recurse left and right—if both return non-null, current node is the LCA.'
          },
          {
            id: 'm-dsa-3',
            prompt: 'Spiral Matrix — Return all elements of an m×n matrix in spiral order.',
            meta: 'Medium • Matrix Simulation',
            answer: 'Maintain top, bottom, left, and right boundaries and shrink each boundary after traversing its edge.'
          }
        ],
        interview: [
          {
            id: 'm-int-1',
            prompt: 'Walk me through your favorite project and one technical bottleneck you fixed.',
            answer: 'Explain architecture, how you profiled or identified the bottleneck, and measurable improvement.'
          },
          {
            id: 'm-int-2',
            prompt: 'Why Microsoft, and which engineering area excites you most?',
            answer: 'Connect your projects to Microsoft products (Azure, Developer Tools, AI Copilot) with specific examples.'
          },
          {
            id: 'm-int-3',
            prompt: 'How do you ensure your code stays maintainable as a codebase grows?',
            answer: 'Mention unit testing, clear interfaces, separation of concerns, and thoughtful code reviews.'
          }
        ]
      }
    },

    {
      id: 'tcs',
      name: 'TCS',
      shortCode: 'TCS',
      accent: 'linear-gradient(135deg, #8b5cf6, #3b82f6)',
      type: 'service',
      typeLabel: 'Service-Based',
      tagline: 'NQT speed, coding logic & TR/HR',
      categories: ['Aptitude', 'Technical', 'DSA & Coding', 'Interview'],
      overview: {
        summary:
          'TCS recruits through the National Qualifier Test (NQT) across Ninja, Digital, and Prime profiles, emphasizing aptitude accuracy and clean foundational coding.',
        roles: 'Ninja, Digital, Prime Software Engineer',
        focusAreas: 'Numerical Ability, Reasoning, Core Programming, SDLC & SQL'
      },
      eligibility: [
        '60% or 6.0 CGPA throughout 10th, 12th, and Graduation',
        'Maximum 1 active backlog allowed during exam (0 at joining)',
        'Academic gap not exceeding 24 months',
        'All engineering & MCA/M.Sc (CS/IT) graduates eligible'
      ],
      selectionProcess: [
        { round: 'Round 1', title: 'TCS NQT Foundation Section', duration: '75 mins', details: 'Numerical Ability, Verbal Ability, and Reasoning Ability.' },
        { round: 'Round 2', title: 'TCS NQT Advanced Section', duration: '90 mins', details: 'Advanced Quant/Reasoning + 2 Hands-on Coding problems.' },
        { round: 'Round 3', title: 'Technical & Managerial (TR/MR)', duration: '35 mins', details: 'Resume projects, OOP/SQL basics, and scenario handling.' },
        { round: 'Round 4', title: 'HR Interview', duration: '20 mins', details: 'Relocation flexibility, communication, and company fit.' }
      ],
      questions: {
        aptitude: [
          {
            id: 't-apt-1',
            prompt: 'A shopkeeper sells an item at ₹1,380 after a 8% discount. What was the marked price?',
            answer: '₹1,500 (1380 / 0.92 = 1500).'
          },
          {
            id: 't-apt-2',
            prompt: 'Find the compound interest on ₹10,000 at 10% p.a. for 2 years compounded annually.',
            answer: '₹2,100 (10000 × 1.1² - 10000 = 2100).'
          },
          {
            id: 't-apt-3',
            prompt: 'In a certain code, READY is written as SFBEZ. How is HIRE written?',
            answer: 'IJSF (Each letter is shifted +1 forward).'
          }
        ],
        technical: [
          {
            id: 't-tech-1',
            prompt: 'Differentiate between DELETE, TRUNCATE, and DROP in SQL.',
            answer: 'DELETE removes specific rows (DML, rollbackable); TRUNCATE clears all rows quickly (DDL); DROP removes the entire table structure.'
          },
          {
            id: 't-tech-2',
            prompt: 'What is Polymorphism in OOP? Give a quick example.',
            answer: 'Ability of an interface or method to behave differently by context—compile-time (overloading) and runtime (overriding).'
          },
          {
            id: 't-tech-3',
            prompt: 'Explain the Waterfall vs. Agile SDLC models.',
            answer: 'Waterfall follows sequential fixed phases; Agile delivers working increments iteratively with continuous feedback.'
          }
        ],
        dsa: [
          {
            id: 't-dsa-1',
            prompt: 'Move all zeros in an array to the end while keeping relative order of non-zero elements.',
            meta: 'Easy • Two Pointers',
            answer: 'Keep a write pointer for non-zero items, overwrite sequentially, and fill remaining indices with 0 in O(n) time.'
          },
          {
            id: 't-dsa-2',
            prompt: 'Check if two strings are Anagrams of each other.',
            meta: 'Easy • Hashing / Frequency Array',
            answer: 'Count character frequencies in a size-26 array, incrementing for string A and decrementing for string B.'
          },
          {
            id: 't-dsa-3',
            prompt: 'Find the Equilibrium Index of an array where left sum equals right sum.',
            meta: 'Easy • Prefix Sum',
            answer: 'Compute totalSum once, then iterate maintaining leftSum and checking leftSum === totalSum - leftSum - arr[i].'
          }
        ],
        interview: [
          {
            id: 't-int-1',
            prompt: 'Explain your final-year academic project in simple, non-jargon terms.',
            answer: 'Cover problem statement, your exact contribution, tech stack chosen, and what you learned.'
          },
          {
            id: 't-int-2',
            prompt: 'Are you comfortable relocating or working across different technology stacks?',
            answer: 'Show adaptability and enthusiasm for learning enterprise cloud, data, or full-stack domains.'
          },
          {
            id: 't-int-3',
            prompt: 'Why do you want to start your career with TCS?',
            answer: 'Mention large-scale global delivery exposure, structured training (ILP), and long-term career mobility.'
          }
        ]
      }
    },

    {
      id: 'infosys',
      name: 'Infosys',
      shortCode: 'IN',
      accent: 'linear-gradient(135deg, #38bdf8, #6366f1)',
      type: 'service',
      typeLabel: 'Service-Based',
      tagline: 'InfyTQ, puzzles & SP/DSE coding',
      categories: ['Aptitude', 'Technical', 'DSA & Coding', 'Interview'],
      overview: {
        summary:
          'Infosys hires across Systems Engineer, Digital Specialist Engineer (DSE), and Specialist Programmer (SP) tracks with strong focus on reasoning puzzles and SQL/DSA.',
        roles: 'Systems Engineer, DSE, Specialist Programmer (SP)',
        focusAreas: 'Logical Puzzles, Cryptarithmetic, DBMS, Python/Java Coding'
      },
      eligibility: [
        'Minimum 60% or 6.0 CGPA in 10th, 12th, and Graduation',
        'No active backlogs at the time of interview',
        'Strong problem-solving & verbal communication skills'
      ],
      selectionProcess: [
        { round: 'Round 1', title: 'Online Aptitude & Pseudocode Test', duration: '100 mins', details: 'Reasoning, Mathematical Ability, Verbal, Pseudocode & Puzzle solving.' },
        { round: 'Round 2', title: 'Coding Round (for DSE / SP)', duration: '180 mins', details: '3 DSA problems ranging from Greedy to Dynamic Programming.' },
        { round: 'Round 3', title: 'Technical & HR Interview', duration: '30–45 mins', details: 'DBMS, OOP, project deep-dive, and behavioral questions.' }
      ],
      questions: {
        aptitude: [
          {
            id: 'i-apt-1',
            prompt: 'Cryptarithmetic: If SEND + MORE = MONEY, what digit does M represent?',
            answer: 'M = 1 (Since two 4-digit numbers carry at most 1 into the 5th digit).'
          },
          {
            id: 'i-apt-2',
            prompt: 'A pipe fills a tank in 6 hours and another empties it in 12 hours. How long to fill together?',
            answer: '12 hours (Net rate = 1/6 - 1/12 = 1/12 per hour).'
          },
          {
            id: 'i-apt-3',
            prompt: 'How many 3-digit numbers can be formed using 1, 2, 3, 4, 5 without repetition?',
            answer: '60 (5 × 4 × 3 = 60).'
          }
        ],
        technical: [
          {
            id: 'i-tech-1',
            prompt: 'What are ACID properties in DBMS?',
            answer: 'Atomicity, Consistency, Isolation, and Durability—guaranteeing reliable database transactions.'
          },
          {
            id: 'i-tech-2',
            prompt: 'What is the difference between abstract class and interface in Java?',
            answer: 'Abstract classes can hold state and concrete methods (single inheritance); interfaces define contracts and support multiple implementation.'
          },
          {
            id: 'i-tech-3',
            prompt: 'Predict pseudocode output: loop i from 1 to 5, if i == 3 continue, sum += i.',
            answer: '12 (1 + 2 + 4 + 5 = 12, since 3 is skipped).'
          }
        ],
        dsa: [
          {
            id: 'i-dsa-1',
            prompt: 'Activity Selection — Maximum number of non-overlapping meetings in one room.',
            meta: 'Medium • Greedy',
            answer: 'Sort activities by finish time and greedily pick the next activity whose start >= last finish.'
          },
          {
            id: 'i-dsa-2',
            prompt: 'Coin Change — Minimum number of coins to make a target amount.',
            meta: 'Medium • Dynamic Programming',
            answer: 'Use 1D bottom-up DP where dp[x] = min(dp[x], 1 + dp[x - coin]).'
          },
          {
            id: 'i-dsa-3',
            prompt: 'Find Missing Number in an array of size n containing 0..n.',
            meta: 'Easy • Math / XOR',
            answer: 'Compare expected sum n(n+1)/2 against actual sum, or XOR all indices and values.'
          }
        ],
        interview: [
          {
            id: 'i-int-1',
            prompt: 'How did you debug the toughest bug in your project?',
            answer: 'Describe isolating the root cause via logs/breakpoints, fixing it cleanly, and adding checks.'
          },
          {
            id: 'i-int-2',
            prompt: 'What new technology trend interests you outside your syllabus?',
            answer: 'Discuss GenAI, Cloud Native apps, or Cybersecurity with a concrete mini-project or hands-on experiment.'
          },
          {
            id: 'i-int-3',
            prompt: 'Tell me about a team conflict and how you resolved it.',
            answer: 'Focus on active listening, aligning on shared goals, and dividing responsibilities fairly.'
          }
        ]
      }
    },

    {
      id: 'wipro',
      name: 'Wipro',
      shortCode: 'W',
      accent: 'linear-gradient(135deg, #a855f7, #06b6d4)',
      type: 'service',
      typeLabel: 'Service-Based',
      tagline: 'NLTH aptitude, essay & core code',
      categories: ['Aptitude', 'Technical', 'DSA & Coding', 'Interview'],
      overview: {
        summary:
          'Wipro’s Elite / Turbo hiring evaluates quantitative speed, written communication (essay writing), and basic automata coding skills.',
        roles: 'Project Engineer (Elite), Turbo Engineer',
        focusAreas: 'Quantitative Aptitude, Essay Writing, C/Java/Python Automata'
      },
      eligibility: [
        '60% or 6.0 CGPA in 10th, 12th, and Graduation',
        'Maximum 3 years education gap allowed',
        'No active backlogs at the time of assessment'
      ],
      selectionProcess: [
        { round: 'Round 1', title: 'Aptitude & Written Communication', duration: '68 mins', details: 'Quant, Logical, Verbal + 20-minute Essay Writing.' },
        { round: 'Round 2', title: 'Online Coding Test', duration: '60 mins', details: '2 Automata coding problems (arrays, strings, patterns).' },
        { round: 'Round 3', title: 'Business / Technical Discussion', duration: '30 mins', details: 'Core language concepts, SQL, and project questions.' }
      ],
      questions: {
        aptitude: [
          {
            id: 'w-apt-1',
            prompt: 'Average of 5 consecutive odd numbers is 27. What is the largest number?',
            answer: '31 (Numbers are 23, 25, 27, 29, 31).'
          },
          {
            id: 'w-apt-2',
            prompt: 'If the ratio of A:B is 3:4 and B:C is 2:5, find A:B:C.',
            answer: '3:4:10 (Scale B:C by 2 to get 4:10).'
          },
          {
            id: 'w-apt-3',
            prompt: 'Find the odd one out: 16, 25, 36, 48, 64.',
            answer: '48 (All others are perfect squares).'
          }
        ],
        technical: [
          {
            id: 'w-tech-1',
            prompt: 'What is the difference between call by value and call by reference?',
            answer: 'Call by value passes a copy of the data; call by reference passes the memory address/reference allowing in-place mutation.'
          },
          {
            id: 'w-tech-2',
            prompt: 'What is a Primary Key vs. a Foreign Key?',
            answer: 'A Primary Key uniquely identifies each row in a table; a Foreign Key links to a Primary Key in another table for referential integrity.'
          },
          {
            id: 'w-tech-3',
            prompt: 'Explain the difference between stack and queue data structures.',
            answer: 'Stack is LIFO (Last In, First Out); Queue is FIFO (First In, First Out).'
          }
        ],
        dsa: [
          {
            id: 'w-dsa-1',
            prompt: 'Check if a given string is a Palindrome ignoring non-alphanumeric characters.',
            meta: 'Easy • Strings / Two Pointers',
            answer: 'Move left and right pointers inward, skipping non-alphanumeric chars and comparing lowercase characters.'
          },
          {
            id: 'w-dsa-2',
            prompt: 'Find the Second Largest element in an array in a single pass.',
            meta: 'Easy • Arrays',
            answer: 'Track firstMax and secondMax variables while iterating once in O(n) time and O(1) space.'
          },
          {
            id: 'w-dsa-3',
            prompt: 'Print Spiral / Diamond number pattern for a given N.',
            meta: 'Easy • Loops & Logic',
            answer: 'Control outer row loops and inner space/number loops symmetrically around N.'
          }
        ],
        interview: [
          {
            id: 'w-int-1',
            prompt: 'What are your strengths and one area you are actively improving?',
            answer: 'Back strengths with examples and show concrete steps you take to improve your weak area.'
          },
          {
            id: 'w-int-2',
            prompt: 'How do you manage tight deadlines during exams and project submissions?',
            answer: 'Discuss breaking tasks into daily milestones and prioritizing high-impact work first.'
          },
          {
            id: 'w-int-3',
            prompt: 'What is your preferred programming language and why?',
            answer: 'Mention practical benefits (e.g., Python for rapid prototyping, Java/C++ for OOP & performance).'
          }
        ]
      }
    },

    {
      id: 'accenture',
      name: 'Accenture',
      shortCode: 'AC',
      accent: 'linear-gradient(135deg, #c084fc, #6366f1)',
      type: 'service',
      typeLabel: 'Service-Based',
      tagline: 'Cognitive assessment, tech MCQs & coding',
      categories: ['Aptitude', 'Technical', 'DSA & Coding', 'Interview'],
      overview: {
        summary:
          'Accenture uses a multi-stage Cognitive & Technical assessment covering pseudocode, networking, cloud fundamentals, and communication skills.',
        roles: 'Associate Software Engineer (ASE), Advanced ASE',
        focusAreas: 'Pseudocode, MS Office/Cloud MCQs, Verbal Communication, Coding'
      },
      eligibility: [
        'All streams of B.E. / B.Tech / M.E. / M.Tech / MCA / M.Sc',
        'No active backlogs during application and onboarding',
        'Maximum 1 year educational gap allowed'
      ],
      selectionProcess: [
        { round: 'Round 1', title: 'Cognitive & Technical Assessment', duration: '90 mins', details: '90 MCQs on Aptitude, English, Pseudocode, Networking & Cloud.' },
        { round: 'Round 2', title: 'Coding Assessment', duration: '45 mins', details: '2 coding questions (easy-to-medium arrays/strings/math).' },
        { round: 'Round 3', title: 'Communication Assessment', duration: '25 mins', details: 'Automated pronunciation, listening, and speaking clarity test.' },
        { round: 'Round 4', title: 'Combined Technical + HR Interview', duration: '30 mins', details: 'Project discussion, teamwork scenarios, and role alignment.' }
      ],
      questions: {
        aptitude: [
          {
            id: 'ac-apt-1',
            prompt: 'If 15% of x is equal to 25% of y, what is the ratio x : y?',
            answer: '5 : 3 (0.15x = 0.25y → x/y = 25/15 = 5/3).'
          },
          {
            id: 'ac-apt-2',
            prompt: 'Statements: All coders are thinkers. Some thinkers are leaders. Conclusion: Some coders are leaders. Valid?',
            answer: 'Does not necessarily follow (No direct overlap is guaranteed).'
          },
          {
            id: 'ac-apt-3',
            prompt: 'A boat goes 12 km downstream in 2 hours and returns in 3 hours. Find boat speed in still water.',
            answer: '5 km/h (Downstream = 6, Upstream = 4; Still water = (6+4)/2 = 5).'
          }
        ],
        technical: [
          {
            id: 'ac-tech-1',
            prompt: 'What are the 3 main cloud service models (IaaS, PaaS, SaaS)?',
            answer: 'IaaS provides virtualized infrastructure (EC2); PaaS provides app runtime (App Engine); SaaS delivers ready software (Gmail).'
          },
          {
            id: 'ac-tech-2',
            prompt: 'What is the purpose of DNS in computer networking?',
            answer: 'Translates human-readable domain names (e.g., hireready.ai) into IP addresses.'
          },
          {
            id: 'ac-tech-3',
            prompt: 'In pseudocode, what does the bitwise XOR operator (^) do when applied to a number with itself?',
            answer: 'It always evaluates to 0 (x ^ x = 0).'
          }
        ],
        dsa: [
          {
            id: 'ac-dsa-1',
            prompt: 'Rat Count House — Find minimum houses needed to supply food for r rats.',
            meta: 'Easy • Array Prefix Sum',
            answer: 'Compute total food required (r × unit) and accumulate array elements until sum >= required.'
          },
          {
            id: 'ac-dsa-2',
            prompt: 'Password Checker — Validate length, digit, uppercase, and no spaces/slashes.',
            meta: 'Easy • String Validation',
            answer: 'Scan characters once tracking boolean flags for digit, uppercase, and invalid symbols.'
          },
          {
            id: 'ac-dsa-3',
            prompt: 'Difference of Sum — Find |sum(divisible by m) - sum(not divisible by m)| up to n.',
            meta: 'Easy • Math Loop',
            answer: 'Iterate 1..n accumulating both sums and return their absolute difference.'
          }
        ],
        interview: [
          {
            id: 'ac-int-1',
            prompt: 'Describe a situation where your team missed a milestone. How did you respond?',
            answer: 'Own the lesson learned, explain how you communicated early, and how you adjusted the workflow.'
          },
          {
            id: 'ac-int-2',
            prompt: 'Why Accenture, and what excites you about consulting-led technology?',
            answer: 'Highlight working across diverse industries, enterprise transformation, and continuous upskilling.'
          },
          {
            id: 'ac-int-3',
            prompt: 'How do you stay calm under pressure during timed assessments?',
            answer: 'Share practical habits: reading requirements carefully, managing time per question, and staying structured.'
          }
        ]
      }
    },

    {
      id: 'capgemini',
      name: 'Capgemini',
      shortCode: 'CG',
      accent: 'linear-gradient(135deg, #22d3ee, #3b82f6)',
      type: 'service',
      typeLabel: 'Service-Based',
      tagline: 'Pseudocode, game-based aptitude & English',
      categories: ['Aptitude', 'Technical', 'DSA & Coding', 'Interview'],
      overview: {
        summary:
          'Capgemini’s Exceller hiring process blends Technical Pseudocode MCQs, English Communication, and interactive Game-Based Aptitude rounds.',
        roles: 'Analyst / Software Engineer, Senior Analyst',
        focusAreas: 'Pseudocode Logic, Data Structures MCQs, Cognitive Games, Coding'
      },
      eligibility: [
        '60% or 6.0 CGPA in 10th, 12th, and Graduation',
        'No active backlogs during selection',
        'Open to B.E. / B.Tech / MCA / M.Sc graduates'
      ],
      selectionProcess: [
        { round: 'Round 1', title: 'Technical Test (Pseudocode & CS)', duration: '40 mins', details: 'Pseudocode output, DS, and Networking/Cloud basics.' },
        { round: 'Round 2', title: 'English Communication Test', duration: '30 mins', details: 'Grammar, reading comprehension, and sentence structure.' },
        { round: 'Round 3', title: 'Game-Based Aptitude', duration: '25 mins', details: '4 interactive cognitive games testing pattern & spatial logic.' },
        { round: 'Round 4', title: 'Coding & Technical/HR Interview', duration: '45 mins', details: 'Coding assessment (for higher package) followed by TR & HR.' }
      ],
      questions: {
        aptitude: [
          {
            id: 'cg-apt-1',
            prompt: 'Game Logic: A 4×4 grid requires each row and column to contain 4 unique symbols. How do you solve fastest?',
            answer: 'Start with rows/columns having 3 filled cells (naked singles) and eliminate candidates systematically.'
          },
          {
            id: 'cg-apt-2',
            prompt: 'A train travels 240 km at 60 km/h and returns at 40 km/h. What is the average speed?',
            answer: '48 km/h (Harmonic mean: 2 × 60 × 40 / (60 + 40) = 48).'
          },
          {
            id: 'cg-apt-3',
            prompt: 'Choose the grammatically correct sentence: "Neither of the students ___ present."',
            answer: '"was" (Neither is singular and takes a singular verb).'
          }
        ],
        technical: [
          {
            id: 'cg-tech-1',
            prompt: 'Which data structure is used internally to implement recursion?',
            answer: 'The Call Stack (storing activation frames, local variables, and return addresses).'
          },
          {
            id: 'cg-tech-2',
            prompt: 'What is normalization in DBMS, and why is 3NF important?',
            answer: 'Normalization reduces redundancy and anomalies; 3NF removes transitive dependencies on non-key attributes.'
          },
          {
            id: 'cg-tech-3',
            prompt: 'What is the worst-case time complexity of QuickSort vs. MergeSort?',
            answer: 'QuickSort is O(n²) worst-case (poor pivot), whereas MergeSort guarantees O(n log n) in all cases.'
          }
        ],
        dsa: [
          {
            id: 'cg-dsa-1',
            prompt: 'Count character occurrences and compress a string (e.g., "aaabb" → "a3b2").',
            meta: 'Easy • String Traversal',
            answer: 'Track consecutive character runs with a counter and append char + count to a result buffer.'
          },
          {
            id: 'cg-dsa-2',
            prompt: 'Rotate an array right by K positions.',
            meta: 'Medium • Array Reversal',
            answer: 'Normalize k = k % n, reverse the whole array, reverse first k elements, then reverse remaining n-k elements.'
          },
          {
            id: 'cg-dsa-3',
            prompt: 'Find the frequency of each unique integer in an array.',
            meta: 'Easy • HashMap',
            answer: 'Iterate once incrementing counts in a HashMap / object map in O(n) time.'
          }
        ],
        interview: [
          {
            id: 'cg-int-1',
            prompt: 'Explain the difference between a library and a framework.',
            answer: 'Your code calls a library; a framework defines the architecture and calls your code (Inversion of Control).'
          },
          {
            id: 'cg-int-2',
            prompt: 'Tell me about a mistake you made in a project and how you fixed it.',
            answer: 'Demonstrate accountability, quick debugging, and preventive steps for the future.'
          },
          {
            id: 'cg-int-3',
            prompt: 'Are you open to learning enterprise platforms like Java Spring, SAP, or Cloud?',
            answer: 'Express readiness to adapt and connect it with your core CS fundamentals.'
          }
        ]
      }
    }
  ];
})();

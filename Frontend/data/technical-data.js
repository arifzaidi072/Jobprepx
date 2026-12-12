/* ==========================================================================
   HireReady AI - Technical Preparation Sample Data
   Purpose: Sample learning content across 3 categories (12 subjects total):
            Programming Languages, Core Computer Science, and AI & ML.
            Each subject includes Beginner/Intermediate/Advanced topics,
            easy definitions, coding examples, interview Q&As, and MCQs.
   ========================================================================== */

(function () {
  'use strict';

  window.HireReady = window.HireReady || {};

  window.HireReady.technicalData = {
    categories: [
      'Programming Languages',
      'Core Computer Science',
      'AI & ML'
    ],

    subjects: [
      /* =================================================================
         PROGRAMMING LANGUAGES
         ================================================================= */
      {
        id: 'java',
        name: 'Java',
        category: 'Programming Languages',
        shortCode: 'JV',
        accent: 'linear-gradient(135deg, #a855f7, #3b82f6)',
        summary: 'JVM architecture, collections, multithreading & enterprise OOP.',
        topics: [
          {
            id: 'java-t1',
            title: 'JVM, JRE & JDK Basics',
            difficulty: 'Beginner',
            definition: 'The JDK is the developer kit to compile Java code, JRE runs it, and JVM executes compiled bytecode on any operating system.',
            codeExample: 'public class HelloHireReady {\n  public static void main(String[] args) {\n    System.out.println("Write once, run anywhere!");\n  }\n}',
            interviewQuestions: [
              {
                q: 'Why is Java called platform-independent?',
                a: 'Java compiles source code into bytecode (.class), which any OS-specific JVM can execute.'
              }
            ]
          },
          {
            id: 'java-t2',
            title: 'Collections Framework (List, Set, Map)',
            difficulty: 'Intermediate',
            definition: 'Ready-to-use data structures: ArrayList keeps order, HashSet stores unique items, and HashMap stores key-value pairs in O(1) average lookup.',
            codeExample: 'Map<String, Integer> scores = new HashMap<>();\nscores.put("DSA", 95);\nSystem.out.println(scores.getOrDefault("DSA", 0));',
            interviewQuestions: [
              {
                q: 'How does HashMap handle hash collisions in Java 8+?',
                a: 'Buckets use a linked list initially and convert to a balanced Red-Black tree when a bucket exceeds the treeify threshold (8).'
              }
            ]
          },
          {
            id: 'java-t3',
            title: 'Multithreading & Synchronization',
            difficulty: 'Advanced',
            definition: 'Running multiple execution paths concurrently within one process while protecting shared state with synchronized blocks or locks.',
            codeExample: 'Runnable task = () -> System.out.println(Thread.currentThread().getName());\nnew Thread(task, "Worker-1").start();',
            interviewQuestions: [
              {
                q: 'What is the difference between volatile and synchronized?',
                a: 'volatile guarantees visibility across threads without locking; synchronized ensures both mutual exclusion and visibility.'
              }
            ]
          }
        ],
        mcqs: [
          {
            id: 'java-q1',
            difficulty: 'Beginner',
            prompt: 'Which component executes Java bytecode?',
            options: ['JDK', 'JVM', 'javac', 'JAR'],
            correctIndex: 1,
            explanation: 'The Java Virtual Machine (JVM) interprets and JIT-compiles bytecode into machine instructions.'
          },
          {
            id: 'java-q2',
            difficulty: 'Intermediate',
            prompt: 'Which collection guarantees unique elements with no guaranteed ordering?',
            options: ['ArrayList', 'LinkedList', 'HashSet', 'TreeMap'],
            correctIndex: 2,
            explanation: 'HashSet stores unique keys backed by a HashMap and does not maintain insertion order.'
          },
          {
            id: 'java-q3',
            difficulty: 'Advanced',
            prompt: 'Which keyword prevents a method from being overridden in a subclass?',
            options: ['static', 'final', 'abstract', 'volatile'],
            correctIndex: 1,
            explanation: 'Marking a method final disallows subclasses from overriding its implementation.'
          }
        ]
      },

      {
        id: 'python',
        name: 'Python',
        category: 'Programming Languages',
        shortCode: 'PY',
        accent: 'linear-gradient(135deg, #3b82f6, #22d3ee)',
        summary: 'Clean syntax, comprehensions, decorators & rapid problem solving.',
        topics: [
          {
            id: 'py-t1',
            title: 'Lists, Tuples & Dictionaries',
            difficulty: 'Beginner',
            definition: 'Lists are mutable sequences, tuples are immutable sequences, and dictionaries map unique hashable keys to values.',
            codeExample: 'nums = [1, 2, 3, 4]\nsquares = [x * x for x in nums if x % 2 == 0]\nprint(squares)  # [4, 16]',
            interviewQuestions: [
              {
                q: 'Why can a tuple be a dictionary key while a list cannot?',
                a: 'Lists are mutable and unhashable; tuples containing immutable items are hashable.'
              }
            ]
          },
          {
            id: 'py-t2',
            title: 'Generators & Iterators',
            difficulty: 'Intermediate',
            definition: 'Generators yield values lazily one at a time using the yield keyword, saving memory for large streams.',
            codeExample: 'def count_up(n):\n  for i in range(1, n + 1):\n    yield i',
            interviewQuestions: [
              {
                q: 'When should you prefer a generator over returning a list?',
                a: 'When processing large datasets or infinite streams where loading all elements into memory at once is wasteful.'
              }
            ]
          },
          {
            id: 'py-t3',
            title: 'Decorators & the GIL',
            difficulty: 'Advanced',
            definition: 'Decorators wrap functions to extend behavior without modifying source code; the Global Interpreter Lock (GIL) allows one thread to execute Python bytecode at a time.',
            codeExample: 'def log_call(fn):\n  def wrapper(*args):\n    print("Calling", fn.__name__)\n    return fn(*args)\n  return wrapper',
            interviewQuestions: [
              {
                q: 'How do you bypass the GIL for CPU-bound tasks in Python?',
                a: 'Use the multiprocessing module (separate processes) or C extensions like NumPy.'
              }
            ]
          }
        ],
        mcqs: [
          {
            id: 'py-q1',
            difficulty: 'Beginner',
            prompt: 'Which Python data type is immutable?',
            options: ['List', 'Dictionary', 'Set', 'Tuple'],
            correctIndex: 3,
            explanation: 'Tuples cannot be modified after creation, unlike lists, dictionaries, and sets.'
          },
          {
            id: 'py-q2',
            difficulty: 'Intermediate',
            prompt: 'What keyword turns a Python function into a lazy generator?',
            options: ['return', 'yield', 'async', 'lambda'],
            correctIndex: 1,
            explanation: 'Using yield pauses function execution and produces items on demand.'
          },
          {
            id: 'py-q3',
            difficulty: 'Advanced',
            prompt: 'For CPU-intensive parallel work in CPython, which approach avoids GIL contention?',
            options: ['threading', 'multiprocessing', 'asyncio', 'weakref'],
            correctIndex: 1,
            explanation: 'multiprocessing spawns separate OS processes, each with its own Python interpreter and GIL.'
          }
        ]
      },

      {
        id: 'cpp',
        name: 'C++',
        category: 'Programming Languages',
        shortCode: 'C++',
        accent: 'linear-gradient(135deg, #6366f1, #a855f7)',
        summary: 'Pointers, STL containers, memory management & competitive DSA.',
        topics: [
          {
            id: 'cpp-t1',
            title: 'Pointers vs References',
            difficulty: 'Beginner',
            definition: 'A pointer stores a memory address and can be null or reassigned; a reference is a non-null alias to an existing variable.',
            codeExample: 'int x = 10;\nint* ptr = &x;\nint& ref = x;\nref = 25; // x becomes 25',
            interviewQuestions: [
              {
                q: 'Can a C++ reference be reassigned to refer to another variable?',
                a: 'No, once bound at initialization, a reference always aliases that same object.'
              }
            ]
          },
          {
            id: 'cpp-t2',
            title: 'Standard Template Library (STL)',
            difficulty: 'Intermediate',
            definition: 'Generic containers and algorithms like vector, unordered_map, priority_queue, and std::sort.',
            codeExample: '#include <vector>\n#include <algorithm>\nstd::vector<int> v = {4, 1, 3};\nstd::sort(v.begin(), v.end());',
            interviewQuestions: [
              {
                q: 'What is the time complexity of std::map vs std::unordered_map lookup?',
                a: 'std::map is O(log n) using a Red-Black tree; std::unordered_map is O(1) average using hashing.'
              }
            ]
          },
          {
            id: 'cpp-t3',
            title: 'Smart Pointers & RAII',
            difficulty: 'Advanced',
            definition: 'RAII ties resource lifetime to object scope; unique_ptr and shared_ptr automate heap cleanup to prevent memory leaks.',
            codeExample: '#include <memory>\nauto node = std::make_unique<int>(42);',
            interviewQuestions: [
              {
                q: 'When would you use std::weak_ptr?',
                a: 'To break circular reference cycles between two std::shared_ptr objects.'
              }
            ]
          }
        ],
        mcqs: [
          {
            id: 'cpp-q1',
            difficulty: 'Beginner',
            prompt: 'Which symbol declares a reference variable in C++?',
            options: ['*', '&', '->', '::'],
            correctIndex: 1,
            explanation: 'Using & in a type declaration (e.g., int& r = x) creates a reference alias.'
          },
          {
            id: 'cpp-q2',
            difficulty: 'Intermediate',
            prompt: 'What is the average lookup complexity of std::unordered_map?',
            options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
            correctIndex: 0,
            explanation: 'unordered_map uses hash buckets, providing O(1) average lookup.'
          },
          {
            id: 'cpp-q3',
            difficulty: 'Advanced',
            prompt: 'Which smart pointer enforces exclusive ownership of a heap object?',
            options: ['shared_ptr', 'weak_ptr', 'unique_ptr', 'auto_ptr'],
            correctIndex: 2,
            explanation: 'std::unique_ptr cannot be copied (only moved), ensuring single ownership.'
          }
        ]
      },

      {
        id: 'javascript',
        name: 'JavaScript',
        category: 'Programming Languages',
        shortCode: 'JS',
        accent: 'linear-gradient(135deg, #8b5cf6, #22d3ee)',
        summary: 'Closures, event loop, promises & modern ES6+ patterns.',
        topics: [
          {
            id: 'js-t1',
            title: 'var, let, const & Hoisting',
            difficulty: 'Beginner',
            definition: 'let and const are block-scoped with a Temporal Dead Zone; var is function-scoped and hoisted initialized as undefined.',
            codeExample: 'const app = "HireReady";\nlet score = 0;\nscore += 10;',
            interviewQuestions: [
              {
                q: 'What is the Temporal Dead Zone (TDZ)?',
                a: 'The period between entering a block scope and the declaration of a let/const variable where accessing it throws ReferenceError.'
              }
            ]
          },
          {
            id: 'js-t2',
            title: 'Closures & Lexical Scope',
            difficulty: 'Intermediate',
            definition: 'A closure allows an inner function to remember and access variables from its outer function even after the outer function returns.',
            codeExample: 'function makeCounter() {\n  let count = 0;\n  return () => ++count;\n}\nconst next = makeCounter();',
            interviewQuestions: [
              {
                q: 'Where are closures commonly used in frontend apps?',
                a: 'Data privacy/encapsulation, event handlers, debouncing, and memoization.'
              }
            ]
          },
          {
            id: 'js-t3',
            title: 'Event Loop, Promises & Async/Await',
            difficulty: 'Advanced',
            definition: 'JavaScript executes synchronous code on the call stack, then drains microtasks (Promise callbacks) before macrotasks (setTimeout).',
            codeExample: 'async function loadProfile() {\n  const res = await fetch("/api/profile");\n  return res.json();\n}',
            interviewQuestions: [
              {
                q: 'Which runs first after synchronous code: Promise.then or setTimeout(..., 0)?',
                a: 'Promise.then runs first because the microtask queue has higher priority than the macrotask queue.'
              }
            ]
          }
        ],
        mcqs: [
          {
            id: 'js-q1',
            difficulty: 'Beginner',
            prompt: 'What is the scope of variables declared with let?',
            options: ['Global only', 'Function scope', 'Block scope', 'Module only'],
            correctIndex: 2,
            explanation: 'let and const are scoped to the nearest enclosing { } block.'
          },
          {
            id: 'js-q2',
            difficulty: 'Intermediate',
            prompt: 'What allows an inner function to retain access to its outer scope variables?',
            options: ['Hoisting', 'Closure', 'Prototyping', 'Currying'],
            correctIndex: 1,
            explanation: 'A closure bundles a function with its lexical environment.'
          },
          {
            id: 'js-q3',
            difficulty: 'Advanced',
            prompt: 'Which queue is processed immediately after the Call Stack clears?',
            options: ['Macrotask Queue', 'Render Queue', 'Microtask Queue', 'Callback Heap'],
            correctIndex: 2,
            explanation: 'The event loop empties the Microtask Queue (Promises) before moving to the next macrotask.'
          }
        ]
      },

      /* =================================================================
         CORE COMPUTER SCIENCE
         ================================================================= */
      {
        id: 'oops',
        name: 'OOPs',
        category: 'Core Computer Science',
        shortCode: 'OOP',
        accent: 'linear-gradient(135deg, #c084fc, #6366f1)',
        summary: 'Encapsulation, inheritance, polymorphism, abstraction & SOLID.',
        topics: [
          {
            id: 'oop-t1',
            title: 'Classes, Objects & Encapsulation',
            difficulty: 'Beginner',
            definition: 'Encapsulation bundles data and methods inside a class while hiding internal state behind controlled getters/setters.',
            codeExample: 'class Account {\n  #balance = 0;\n  deposit(amt) { if (amt > 0) this.#balance += amt; }\n}',
            interviewQuestions: [
              {
                q: 'How do encapsulation and abstraction differ?',
                a: 'Encapsulation hides data via access modifiers; abstraction hides complex implementation details behind a simple interface.'
              }
            ]
          },
          {
            id: 'oop-t2',
            title: 'Inheritance & Polymorphism',
            difficulty: 'Intermediate',
            definition: 'Inheritance reuses parent behavior; polymorphism lets one interface take multiple forms via method overloading and overriding.',
            codeExample: 'class Shape { area() { return 0; } }\nclass Square extends Shape {\n  constructor(s) { super(); this.s = s; }\n  area() { return this.s * this.s; }\n}',
            interviewQuestions: [
              {
                q: 'What is compile-time vs runtime polymorphism?',
                a: 'Method overloading is resolved at compile time; method overriding via dynamic dispatch is resolved at runtime.'
              }
            ]
          },
          {
            id: 'oop-t3',
            title: 'SOLID Design Principles',
            difficulty: 'Advanced',
            definition: 'Five object-oriented guidelines (Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion) for maintainable software.',
            codeExample: '// Depend on abstractions, not concrete classes\nclass Notifier { constructor(channel) { this.channel = channel; } }',
            interviewQuestions: [
              {
                q: 'What does the Open/Closed Principle state?',
                a: 'Software entities should be open for extension, but closed for modification.'
              }
            ]
          }
        ],
        mcqs: [
          {
            id: 'oop-q1',
            difficulty: 'Beginner',
            prompt: 'Wrapping data and methods together into a single unit is known as:',
            options: ['Polymorphism', 'Encapsulation', 'Overloading', 'Coupling'],
            correctIndex: 1,
            explanation: 'Encapsulation binds state and behavior inside a class and restricts direct access.'
          },
          {
            id: 'oop-q2',
            difficulty: 'Intermediate',
            prompt: 'Method overriding is an example of:',
            options: ['Compile-time polymorphism', 'Runtime polymorphism', 'Static binding', 'Data hiding'],
            correctIndex: 1,
            explanation: 'The JVM/runtime decides which overridden method to invoke based on the actual object type.'
          },
          {
            id: 'oop-q3',
            difficulty: 'Advanced',
            prompt: 'Which SOLID principle says subclasses must be substitutable for their base classes?',
            options: ['Single Responsibility', 'Open/Closed', 'Liskov Substitution', 'Interface Segregation'],
            correctIndex: 2,
            explanation: 'Liskov Substitution Principle (LSP) requires derived classes to honor base class contracts.'
          }
        ]
      },

      {
        id: 'dbms',
        name: 'DBMS',
        category: 'Core Computer Science',
        shortCode: 'DB',
        accent: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
        summary: 'Normalization, keys, ACID transactions & B+ tree indexing.',
        topics: [
          {
            id: 'dbms-t1',
            title: 'Keys & Schema Basics',
            difficulty: 'Beginner',
            definition: 'Primary keys uniquely identify rows, candidate keys are minimal superkeys, and foreign keys enforce referential integrity across tables.',
            codeExample: 'CREATE TABLE Students (\n  student_id INT PRIMARY KEY,\n  email VARCHAR(120) UNIQUE\n);',
            interviewQuestions: [
              {
                q: 'Can a Primary Key contain NULL values?',
                a: 'No. A Primary Key must be both unique and NOT NULL.'
              }
            ]
          },
          {
            id: 'dbms-t2',
            title: 'Normalization (1NF to BCNF)',
            difficulty: 'Intermediate',
            definition: 'Organizing tables to eliminate duplicate data and insert/update/delete anomalies.',
            codeExample: '-- Split repeating groups & transitive dependencies\n-- 1NF: Atomic values | 2NF: No partial dep | 3NF: No transitive dep',
            interviewQuestions: [
              {
                q: 'What dependency is removed when moving from 2NF to 3NF?',
                a: 'Transitive dependencies where a non-key column depends on another non-key column.'
              }
            ]
          },
          {
            id: 'dbms-t3',
            title: 'ACID Properties & Indexing',
            difficulty: 'Advanced',
            definition: 'Atomicity, Consistency, Isolation, and Durability protect transaction safety; B+ Tree indexes speed up reads.',
            codeExample: 'BEGIN TRANSACTION;\nUPDATE Accounts SET balance = balance - 500 WHERE id = 1;\nCOMMIT;',
            interviewQuestions: [
              {
                q: 'What is the trade-off of adding too many indexes to a table?',
                a: 'SELECT queries get faster, but INSERT/UPDATE/DELETE operations slow down because indexes must also be updated.'
              }
            ]
          }
        ],
        mcqs: [
          {
            id: 'dbms-q1',
            difficulty: 'Beginner',
            prompt: 'Which key links a column in one table to the Primary Key of another table?',
            options: ['Candidate Key', 'Foreign Key', 'Composite Key', 'Alternate Key'],
            correctIndex: 1,
            explanation: 'A Foreign Key references a Primary Key in another table to maintain referential integrity.'
          },
          {
            id: 'dbms-q2',
            difficulty: 'Intermediate',
            prompt: 'Which normal form eliminates transitive dependencies?',
            options: ['1NF', '2NF', '3NF', '0NF'],
            correctIndex: 2,
            explanation: 'Third Normal Form (3NF) removes transitive functional dependencies on non-prime attributes.'
          },
          {
            id: 'dbms-q3',
            difficulty: 'Advanced',
            prompt: 'In ACID, which property guarantees committed changes survive power failure?',
            options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
            correctIndex: 3,
            explanation: 'Durability ensures committed transactions persist permanently using write-ahead logs.'
          }
        ]
      },

      {
        id: 'sql',
        name: 'SQL',
        category: 'Core Computer Science',
        shortCode: 'SQL',
        accent: 'linear-gradient(135deg, #22d3ee, #6366f1)',
        summary: 'Joins, aggregations, subqueries & window functions.',
        topics: [
          {
            id: 'sql-t1',
            title: 'SELECT, WHERE & ORDER BY',
            difficulty: 'Beginner',
            definition: 'Core querying clauses used to filter rows, pick columns, and sort output cleanly.',
            codeExample: 'SELECT name, cgpa FROM Candidates\nWHERE cgpa >= 8.0\nORDER BY cgpa DESC;',
            interviewQuestions: [
              {
                q: 'What is the difference between WHERE and HAVING?',
                a: 'WHERE filters individual rows before grouping; HAVING filters aggregated groups after GROUP BY.'
              }
            ]
          },
          {
            id: 'sql-t2',
            title: 'SQL Joins (INNER, LEFT, RIGHT)',
            difficulty: 'Intermediate',
            definition: 'Joins combine rows from two or more tables using related columns.',
            codeExample: 'SELECT s.name, c.company_name\nFROM Students s\nLEFT JOIN Applications c ON s.id = c.student_id;',
            interviewQuestions: [
              {
                q: 'What does a LEFT JOIN return when there is no match in the right table?',
                a: 'All rows from the left table with NULL values for the unmatched right-table columns.'
              }
            ]
          },
          {
            id: 'sql-t3',
            title: 'Window Functions & Nth Highest',
            difficulty: 'Advanced',
            definition: 'Functions like ROW_NUMBER(), RANK(), and DENSE_RANK() compute rankings across partitions without collapsing rows.',
            codeExample: 'SELECT name, salary,\n  DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk\nFROM Employees;',
            interviewQuestions: [
              {
                q: 'How do RANK() and DENSE_RANK() handle ties?',
                a: 'Both assign the same rank to ties, but RANK() skips the next number while DENSE_RANK() does not.'
              }
            ]
          }
        ],
        mcqs: [
          {
            id: 'sql-q1',
            difficulty: 'Beginner',
            prompt: 'Which clause filters groups created by GROUP BY?',
            options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
            correctIndex: 1,
            explanation: 'HAVING applies conditions to grouped aggregate results.'
          },
          {
            id: 'sql-q2',
            difficulty: 'Intermediate',
            prompt: 'Which JOIN returns only rows with matching keys in both tables?',
            options: ['LEFT JOIN', 'RIGHT JOIN', 'INNER JOIN', 'CROSS JOIN'],
            correctIndex: 2,
            explanation: 'INNER JOIN keeps strictly the intersection of matching rows.'
          },
          {
            id: 'sql-q3',
            difficulty: 'Advanced',
            prompt: 'Which window function assigns consecutive ranks without gaps on ties?',
            options: ['RANK()', 'DENSE_RANK()', 'ROW_NUMBER()', 'NTILE()'],
            correctIndex: 1,
            explanation: 'DENSE_RANK() leaves no gaps in rank values after tied rows.'
          }
        ]
      },

      {
        id: 'os',
        name: 'Operating Systems',
        category: 'Core Computer Science',
        shortCode: 'OS',
        accent: 'linear-gradient(135deg, #a855f7, #06b6d4)',
        summary: 'CPU scheduling, deadlocks, virtual memory & paging.',
        topics: [
          {
            id: 'os-t1',
            title: 'Processes, Threads & Scheduling',
            difficulty: 'Beginner',
            definition: 'The OS schedules CPU time across ready processes using algorithms like FCFS, SJF, and Round Robin.',
            codeExample: '// Round Robin gives each process a fixed time quantum q\n// Lower waiting time for interactive apps',
            interviewQuestions: [
              {
                q: 'What is context switching?',
                a: 'Saving the CPU state (registers, PC) of the running process into its PCB and loading the next process state.'
              }
            ]
          },
          {
            id: 'os-t2',
            title: 'Deadlocks & Synchronization',
            difficulty: 'Intermediate',
            definition: 'A deadlock occurs when processes wait forever for resources held by one another.',
            codeExample: '// 4 Coffman Conditions:\n// Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait',
            interviewQuestions: [
              {
                q: 'What is Banker’s Algorithm used for?',
                a: 'Deadlock avoidance—checking if granting a resource request keeps the system in a safe state.'
              }
            ]
          },
          {
            id: 'os-t3',
            title: 'Virtual Memory & Page Replacement',
            difficulty: 'Advanced',
            definition: 'Virtual memory maps logical pages to physical RAM frames, using LRU or FIFO replacement on page faults.',
            codeExample: '// Page Fault occurs when a referenced page is not in RAM\n// OS loads it from disk swap space',
            interviewQuestions: [
              {
                q: 'What is thrashing in an Operating System?',
                a: 'Excessive paging where the CPU spends more time swapping pages between disk and RAM than executing instructions.'
              }
            ]
          }
        ],
        mcqs: [
          {
            id: 'os-q1',
            difficulty: 'Beginner',
            prompt: 'Which scheduling algorithm uses a fixed time quantum?',
            options: ['FCFS', 'SJF', 'Round Robin', 'LIFO'],
            correctIndex: 2,
            explanation: 'Round Robin cycles through ready processes for one fixed time slice each.'
          },
          {
            id: 'os-q2',
            difficulty: 'Intermediate',
            prompt: 'Which is NOT one of the 4 Coffman conditions for deadlock?',
            options: ['Mutual Exclusion', 'Circular Wait', 'Preemption Allowed', 'Hold and Wait'],
            correctIndex: 2,
            explanation: 'Deadlock requires No Preemption; allowing preemption actually prevents deadlock.'
          },
          {
            id: 'os-q3',
            difficulty: 'Advanced',
            prompt: 'Which data structure speeds up virtual-to-physical address translation?',
            options: ['TLB', 'PCB', 'Semaphore', 'Inode'],
            correctIndex: 0,
            explanation: 'The Translation Lookaside Buffer (TLB) caches recent page-table translations in hardware.'
          }
        ]
      },

      {
        id: 'cn',
        name: 'Computer Networks',
        category: 'Core Computer Science',
        shortCode: 'CN',
        accent: 'linear-gradient(135deg, #6366f1, #ec4899)',
        summary: 'OSI/TCP-IP layers, HTTP/HTTPS, DNS & routing protocols.',
        topics: [
          {
            id: 'cn-t1',
            title: 'OSI Model & TCP/IP Layers',
            difficulty: 'Beginner',
            definition: 'A layered communication blueprint separating physical transmission, IP routing, transport reliability, and application protocols.',
            codeExample: '// 7 OSI Layers: Physical -> Data Link -> Network -> Transport\n// -> Session -> Presentation -> Application',
            interviewQuestions: [
              {
                q: 'Which layer do Routers and Switches operate at respectively?',
                a: 'Switches operate primarily at Layer 2 (Data Link); Routers operate at Layer 3 (Network).'
              }
            ]
          },
          {
            id: 'cn-t2',
            title: 'TCP vs UDP & 3-Way Handshake',
            difficulty: 'Intermediate',
            definition: 'TCP establishes reliable connections via SYN → SYN-ACK → ACK; UDP sends datagrams without handshake overhead.',
            codeExample: '// TCP 3-Way Handshake:\n// Client --SYN--> Server\n// Client <--SYN-ACK-- Server\n// Client --ACK--> Server',
            interviewQuestions: [
              {
                q: 'Why is UDP used for video streaming and online gaming?',
                a: 'Low latency matters more than retransmitting an occasional dropped frame.'
              }
            ]
          },
          {
            id: 'cn-t3',
            title: 'HTTP, HTTPS, DNS & Status Codes',
            difficulty: 'Advanced',
            definition: 'DNS resolves domains to IP addresses; HTTPS encrypts HTTP traffic over TLS.',
            codeExample: '// Common HTTP Status Codes:\n// 200 OK | 201 Created | 401 Unauthorized | 404 Not Found | 500 Server Error',
            interviewQuestions: [
              {
                q: 'How does HTTPS secure data in transit?',
                a: 'TLS uses asymmetric cryptography during handshake to safely exchange a symmetric session key for fast encryption.'
              }
            ]
          }
        ],
        mcqs: [
          {
            id: 'cn-q1',
            difficulty: 'Beginner',
            prompt: 'At which OSI layer does IP addressing operate?',
            options: ['Physical', 'Data Link', 'Network', 'Transport'],
            correctIndex: 2,
            explanation: 'Layer 3 (Network Layer) handles logical IP addressing and packet routing.'
          },
          {
            id: 'cn-q2',
            difficulty: 'Intermediate',
            prompt: 'What is the correct sequence of the TCP 3-way handshake?',
            options: ['ACK -> SYN -> FIN', 'SYN -> SYN-ACK -> ACK', 'SYN -> ACK -> FIN', 'FIN -> ACK -> SYN'],
            correctIndex: 1,
            explanation: 'Client sends SYN, Server replies SYN-ACK, and Client confirms with ACK.'
          },
          {
            id: 'cn-q3',
            difficulty: 'Advanced',
            prompt: 'Which HTTP status code indicates an unauthenticated request?',
            options: ['200', '301', '401', '503'],
            correctIndex: 2,
            explanation: '401 Unauthorized indicates missing or invalid authentication credentials.'
          }
        ]
      },

      /* =================================================================
         AI & ML
         ================================================================= */
      {
        id: 'ml',
        name: 'Machine Learning',
        category: 'AI & ML',
        shortCode: 'ML',
        accent: 'linear-gradient(135deg, #a855f7, #ec4899)',
        summary: 'Supervised/unsupervised learning, bias-variance & evaluation metrics.',
        topics: [
          {
            id: 'ml-t1',
            title: 'Supervised vs Unsupervised Learning',
            difficulty: 'Beginner',
            definition: 'Supervised learning trains on labeled input-output pairs; unsupervised learning discovers hidden clusters or structure in unlabeled data.',
            codeExample: 'from sklearn.linear_model import LogisticRegression\nmodel = LogisticRegression()\nmodel.fit(X_train, y_train)',
            interviewQuestions: [
              {
                q: 'Give one example each of Regression and Classification.',
                a: 'Regression predicts continuous salary values; Classification predicts whether a candidate is hired (Yes/No).'
              }
            ]
          },
          {
            id: 'ml-t2',
            title: 'Overfitting, Bias-Variance & Regularization',
            difficulty: 'Intermediate',
            definition: 'Overfitting memorizes training noise (high variance); L1/L2 regularization penalizes large weights to improve generalization.',
            codeExample: '// Ridge (L2) adds lambda * sum(w^2) to loss\n// Lasso (L1) adds lambda * sum(|w|) for sparsity',
            interviewQuestions: [
              {
                q: 'How can you reduce high variance (overfitting)?',
                a: 'Collect more training data, use cross-validation, apply L1/L2 regularization, or simplify model complexity.'
              }
            ]
          },
          {
            id: 'ml-t3',
            title: 'Precision, Recall, F1 & ROC-AUC',
            difficulty: 'Advanced',
            definition: 'Accuracy fails on imbalanced datasets; Precision measures positive correctness while Recall measures positive coverage.',
            codeExample: '// Precision = TP / (TP + FP)\n// Recall    = TP / (TP + FN)\n// F1 = 2 * (P * R) / (P + R)',
            interviewQuestions: [
              {
                q: 'When is Recall more critical than Precision?',
                a: 'In medical screening or fraud detection, where missing a true positive (False Negative) is very costly.'
              }
            ]
          }
        ],
        mcqs: [
          {
            id: 'ml-q1',
            difficulty: 'Beginner',
            prompt: 'K-Means Clustering is an example of:',
            options: ['Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning', 'Regression'],
            correctIndex: 1,
            explanation: 'K-Means groups unlabeled data points into K clusters without target labels.'
          },
          {
            id: 'ml-q2',
            difficulty: 'Intermediate',
            prompt: 'High training accuracy paired with poor test accuracy indicates:',
            options: ['Underfitting', 'Overfitting', 'High Bias', 'Data Leakage'],
            correctIndex: 1,
            explanation: 'Overfitting happens when a model learns training noise and fails to generalize.'
          },
          {
            id: 'ml-q3',
            difficulty: 'Advanced',
            prompt: 'Which metric combines Precision and Recall into a single harmonic mean?',
            options: ['MSE', 'R-Squared', 'F1 Score', 'Silhouette Score'],
            correctIndex: 2,
            explanation: 'F1 Score is the harmonic mean of Precision and Recall.'
          }
        ]
      },

      {
        id: 'dl',
        name: 'Deep Learning',
        category: 'AI & ML',
        shortCode: 'DL',
        accent: 'linear-gradient(135deg, #3b82f6, #a855f7)',
        summary: 'Neural networks, backpropagation, CNNs & Transformers.',
        topics: [
          {
            id: 'dl-t1',
            title: 'Perceptrons & Activation Functions',
            difficulty: 'Beginner',
            definition: 'Activation functions like ReLU and Sigmoid introduce non-linearity so multi-layer neural networks can learn complex patterns.',
            codeExample: 'def relu(x):\n  return max(0, x)',
            interviewQuestions: [
              {
                q: 'Why do neural networks need non-linear activation functions?',
                a: 'Without non-linearity, stacked layers collapse into a single linear transformation.'
              }
            ]
          },
          {
            id: 'dl-t2',
            title: 'Backpropagation & Gradient Descent',
            difficulty: 'Intermediate',
            definition: 'Backpropagation applies the chain rule to compute loss gradients and update weights via optimizers like Adam or SGD.',
            codeExample: '// Weight update rule:\n// w = w - learning_rate * dLoss/dw',
            interviewQuestions: [
              {
                q: 'What causes the vanishing gradient problem, and how does ReLU help?',
                a: 'Sigmoid/tanh saturate near 0 or 1, shrinking gradients; ReLU maintains gradient = 1 for positive inputs.'
              }
            ]
          },
          {
            id: 'dl-t3',
            title: 'CNNs, RNNs & Self-Attention',
            difficulty: 'Advanced',
            definition: 'CNNs extract spatial image features, while Transformers use Self-Attention to model long-range sequence context in parallel.',
            codeExample: '// Attention(Q, K, V) = softmax((Q * K^T) / sqrt(d_k)) * V',
            interviewQuestions: [
              {
                q: 'Why did Transformers replace RNNs for modern LLMs?',
                a: 'Self-Attention processes all tokens in parallel and avoids sequential bottlenecks over long sequences.'
              }
            ]
          }
        ],
        mcqs: [
          {
            id: 'dl-q1',
            difficulty: 'Beginner',
            prompt: 'What does ReLU(x) return when x = -5?',
            options: ['-5', '0', '1', '5'],
            correctIndex: 1,
            explanation: 'ReLU(x) = max(0, x), so negative inputs output 0.'
          },
          {
            id: 'dl-q2',
            difficulty: 'Intermediate',
            prompt: 'Which technique randomly disables neurons during training to reduce overfitting?',
            options: ['Pooling', 'Dropout', 'Padding', 'Tokenization'],
            correctIndex: 1,
            explanation: 'Dropout prevents co-adaptation of neurons by zeroing random activations during training.'
          },
          {
            id: 'dl-q3',
            difficulty: 'Advanced',
            prompt: 'Which mechanism allows Transformers to weigh relationships between all tokens simultaneously?',
            options: ['Max Pooling', 'Self-Attention', 'Batch Norm', 'K-Nearest Neighbors'],
            correctIndex: 1,
            explanation: 'Self-Attention computes Query-Key compatibility across all positions in parallel.'
          }
        ]
      },

      {
        id: 'ai',
        name: 'Artificial Intelligence',
        category: 'AI & ML',
        shortCode: 'AI',
        accent: 'linear-gradient(135deg, #22d3ee, #a855f7)',
        summary: 'Search algorithms, heuristics, GenAI & LLM agents.',
        topics: [
          {
            id: 'ai-t1',
            title: 'Intelligent Agents & Uninformed Search',
            difficulty: 'Beginner',
            definition: 'AI agents perceive environments and act toward goals using BFS (shortest steps) or DFS (memory-efficient exploration).',
            codeExample: '// BFS uses a Queue (FIFO) -> guarantees shortest unweighted path\n// DFS uses a Stack / Recursion -> explores deep paths first',
            interviewQuestions: [
              {
                q: 'When does BFS guarantee an optimal solution?',
                a: 'When all step costs are equal (unweighted graphs).'
              }
            ]
          },
          {
            id: 'ai-t2',
            title: 'Heuristic Search (A* & Minimax)',
            difficulty: 'Intermediate',
            definition: 'A* combines actual path cost g(n) with heuristic estimate h(n) to reach goals faster; Minimax powers two-player game trees.',
            codeExample: '// A* evaluation function:\n// f(n) = g(n) + h(n)   (h(n) must be admissible)',
            interviewQuestions: [
              {
                q: 'What makes an A* heuristic admissible?',
                a: 'It never overestimates the true remaining cost to reach the goal.'
              }
            ]
          },
          {
            id: 'ai-t3',
            title: 'Generative AI, Prompting & RAG',
            difficulty: 'Advanced',
            definition: 'Retrieval-Augmented Generation (RAG) grounds Large Language Models with external knowledge bases to reduce hallucinations.',
            codeExample: '// RAG Flow: User Query -> Vector Search -> Top-K Context -> LLM Prompt -> Grounded Answer',
            interviewQuestions: [
              {
                q: 'Why is RAG often preferred over fine-tuning for up-to-date company data?',
                a: 'RAG updates knowledge instantly via vector retrieval without expensive model retraining and cites source chunks.'
              }
            ]
          }
        ],
        mcqs: [
          {
            id: 'ai-q1',
            difficulty: 'Beginner',
            prompt: 'Which data structure powers Breadth-First Search (BFS)?',
            options: ['Stack', 'Queue', 'Heap', 'Trie'],
            correctIndex: 1,
            explanation: 'BFS explores level by level using a FIFO Queue.'
          },
          {
            id: 'ai-q2',
            difficulty: 'Intermediate',
            prompt: 'In A* search f(n) = g(n) + h(n), what does g(n) represent?',
            options: ['Estimated cost to goal', 'Actual cost from start to n', 'Branching factor', 'Tree depth limit'],
            correctIndex: 1,
            explanation: 'g(n) is the exact cost incurred from the start node to node n.'
          },
          {
            id: 'ai-q3',
            difficulty: 'Advanced',
            prompt: 'What does RAG stand for in Generative AI systems?',
            options: [
              'Random Activation Gradient',
              'Retrieval-Augmented Generation',
              'Recursive Agent Graph',
              'Regularized Attention Gate'
            ],
            correctIndex: 1,
            explanation: 'Retrieval-Augmented Generation fetches relevant external documents before generating a response.'
          }
        ]
      }
    ]
  };
})();

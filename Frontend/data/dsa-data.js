/* ==========================================================================
   HireReady AI - DSA & Coding Practice Dummy Data
   Purpose: Provide 16 sample coding problems spanning all 13 DSA topics and
            Easy/Medium/Hard difficulty levels, complete with descriptions,
            examples, constraints, hints, complexities, sample test cases,
            and starter templates for Java, Python, and C++.
   ========================================================================== */

(function () {
  'use strict';

  window.HireReady = window.HireReady || {};

  window.HireReady.dsaData = {
    topics: [
      'Arrays',
      'Strings',
      'Searching',
      'Sorting',
      'Linked Lists',
      'Stack',
      'Queue',
      'Trees',
      'Graphs',
      'Recursion',
      'Backtracking',
      'Greedy Algorithms',
      'Dynamic Programming'
    ],

    languages: [
      { id: 'java', label: 'Java', monacoId: 'java' },
      { id: 'python', label: 'Python', monacoId: 'python' },
      { id: 'cpp', label: 'C++', monacoId: 'cpp' }
    ],

    problems: [
      {
        id: 'two-sum',
        title: 'Two Sum',
        topic: 'Arrays',
        difficulty: 'Easy',
        description:
          'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target. You may assume each input has exactly one solution.',
        examples: [
          { input: 'nums = [2, 7, 11, 15], target = 9', output: '[0, 1]', note: 'nums[0] + nums[1] == 9' },
          { input: 'nums = [3, 2, 4], target = 6', output: '[1, 2]' }
        ],
        constraints: [
          '2 <= nums.length <= 10^4',
          '-10^9 <= nums[i] <= 10^9',
          'Only one valid answer exists.'
        ],
        hints: [
          'A brute-force nested loop checks all pairs in O(n^2) time.',
          'Store each seen value and its index in a Hash Map so you can check (target - nums[i]) in O(1).'
        ],
        complexity: { time: 'O(n)', space: 'O(n)' },
        testCases: [
          { label: 'Case 1', input: 'nums = [2,7,11,15], target = 9', expected: '[0, 1]' },
          { label: 'Case 2', input: 'nums = [3,2,4], target = 6', expected: '[1, 2]' }
        ],
        starterCode: {
          java: 'import java.util.*;\n\nclass Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Write your solution here\n        return new int[]{};\n    }\n}',
          python: 'class Solution:\n    def twoSum(self, nums: list[int], target: int) -> list[int]:\n        # Write your solution here\n        pass',
          cpp: '#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Write your solution here\n        return {};\n    }\n};'
        }
      },

      {
        id: 'max-subarray',
        title: 'Maximum Subarray (Kadane’s Algorithm)',
        topic: 'Arrays',
        difficulty: 'Medium',
        description:
          'Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.',
        examples: [
          { input: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]', output: '6', note: 'Subarray [4, -1, 2, 1] has sum 6.' },
          { input: 'nums = [1]', output: '1' }
        ],
        constraints: ['1 <= nums.length <= 10^5', '-10^4 <= nums[i] <= 10^4'],
        hints: [
          'Track the best subarray sum ending at the current index.',
          'If currentSum drops below 0, reset it or start fresh from nums[i].'
        ],
        complexity: { time: 'O(n)', space: 'O(1)' },
        testCases: [
          { label: 'Case 1', input: 'nums = [-2,1,-3,4,-1,2,1,-5,4]', expected: '6' },
          { label: 'Case 2', input: 'nums = [5,4,-1,7,8]', expected: '23' }
        ],
        starterCode: {
          java: 'class Solution {\n    public int maxSubArray(int[] nums) {\n        // Kadane\'s algorithm\n        return 0;\n    }\n}',
          python: 'class Solution:\n    def maxSubArray(self, nums: list[int]) -> int:\n        # Kadane\'s algorithm\n        pass',
          cpp: '#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxSubArray(vector<int>& nums) {\n        // Kadane\'s algorithm\n        return 0;\n    }\n};'
        }
      },

      {
        id: 'valid-anagram',
        title: 'Valid Anagram',
        topic: 'Strings',
        difficulty: 'Easy',
        description:
          'Given two strings s and t, return true if t is an anagram of s, and false otherwise.',
        examples: [
          { input: 's = "anagram", t = "nagaram"', output: 'true' },
          { input: 's = "rat", t = "car"', output: 'false' }
        ],
        constraints: ['1 <= s.length, t.length <= 5 * 10^4', 's and t consist of lowercase English letters.'],
        hints: [
          'If lengths differ, return false immediately.',
          'Use a fixed size-26 frequency array to count characters.'
        ],
        complexity: { time: 'O(n)', space: 'O(1)' },
        testCases: [
          { label: 'Case 1', input: 's = "anagram", t = "nagaram"', expected: 'true' },
          { label: 'Case 2', input: 's = "rat", t = "car"', expected: 'false' }
        ],
        starterCode: {
          java: 'class Solution {\n    public boolean isAnagram(String s, String t) {\n        // Write your solution here\n        return false;\n    }\n}',
          python: 'class Solution:\n    def isAnagram(self, s: str, t: str) -> bool:\n        # Write your solution here\n        pass',
          cpp: '#include <string>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isAnagram(string s, string t) {\n        // Write your solution here\n        return false;\n    }\n};'
        }
      },

      {
        id: 'longest-substring',
        title: 'Longest Substring Without Repeating Characters',
        topic: 'Strings',
        difficulty: 'Medium',
        description:
          'Given a string s, find the length of the longest substring without repeating characters.',
        examples: [
          { input: 's = "abcabcbb"', output: '3', note: 'Answer is "abc", length 3.' },
          { input: 's = "bbbbb"', output: '1' }
        ],
        constraints: ['0 <= s.length <= 5 * 10^4', 's consists of English letters, digits, symbols and spaces.'],
        hints: [
          'Use a Sliding Window with left and right pointers.',
          'Track last seen index of each character to jump left forward in O(1).'
        ],
        complexity: { time: 'O(n)', space: 'O(min(n, m))' },
        testCases: [
          { label: 'Case 1', input: 's = "abcabcbb"', expected: '3' },
          { label: 'Case 2', input: 's = "pwwkew"', expected: '3' }
        ],
        starterCode: {
          java: 'class Solution {\n    public int lengthOfLongestSubstring(String s) {\n        // Sliding window approach\n        return 0;\n    }\n}',
          python: 'class Solution:\n    def lengthOfLongestSubstring(self, s: str) -> int:\n        # Sliding window approach\n        pass',
          cpp: '#include <string>\nusing namespace std;\n\nclass Solution {\npublic:\n    int lengthOfLongestSubstring(string s) {\n        // Sliding window approach\n        return 0;\n    }\n};'
        }
      },

      {
        id: 'binary-search',
        title: 'Binary Search',
        topic: 'Searching',
        difficulty: 'Easy',
        description:
          'Given a sorted array of integers nums in ascending order and an integer target, write a function to search target in nums. If target exists, return its index; otherwise return -1.',
        examples: [
          { input: 'nums = [-1, 0, 3, 5, 9, 12], target = 9', output: '4' },
          { input: 'nums = [-1, 0, 3, 5, 9, 12], target = 2', output: '-1' }
        ],
        constraints: ['1 <= nums.length <= 10^4', 'All integers in nums are unique and sorted ascending.'],
        hints: [
          'Compare target with mid = left + (right - left) / 2.',
          'Discard half of the search space on every step.'
        ],
        complexity: { time: 'O(log n)', space: 'O(1)' },
        testCases: [
          { label: 'Case 1', input: 'nums = [-1,0,3,5,9,12], target = 9', expected: '4' },
          { label: 'Case 2', input: 'nums = [-1,0,3,5,9,12], target = 2', expected: '-1' }
        ],
        starterCode: {
          java: 'class Solution {\n    public int search(int[] nums, int target) {\n        // Binary search implementation\n        return -1;\n    }\n}',
          python: 'class Solution:\n    def search(self, nums: list[int], target: int) -> int:\n        # Binary search implementation\n        return -1',
          cpp: '#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    int search(vector<int>& nums, int target) {\n        // Binary search implementation\n        return -1;\n    }\n};'
        }
      },

      {
        id: 'merge-intervals',
        title: 'Merge Intervals',
        topic: 'Sorting',
        difficulty: 'Medium',
        description:
          'Given an array of intervals where intervals[i] = [start_i, end_i], merge all overlapping intervals and return an array of the non-overlapping intervals.',
        examples: [
          { input: 'intervals = [[1,3],[2,6],[8,10],[15,18]]', output: '[[1,6],[8,10],[15,18]]' },
          { input: 'intervals = [[1,4],[4,5]]', output: '[[1,5]]' }
        ],
        constraints: ['1 <= intervals.length <= 10^4', 'intervals[i].length == 2'],
        hints: [
          'Sort intervals by their start time first.',
          'If current.start <= lastMerged.end, update lastMerged.end = max(lastMerged.end, current.end).'
        ],
        complexity: { time: 'O(n log n)', space: 'O(n)' },
        testCases: [
          { label: 'Case 1', input: '[[1,3],[2,6],[8,10],[15,18]]', expected: '[[1,6],[8,10],[15,18]]' },
          { label: 'Case 2', input: '[[1,4],[4,5]]', expected: '[[1,5]]' }
        ],
        starterCode: {
          java: 'import java.util.*;\n\nclass Solution {\n    public int[][] merge(int[][] intervals) {\n        // Sort and merge intervals\n        return new int[][]{};\n    }\n}',
          python: 'class Solution:\n    def merge(self, intervals: list[list[int]]) -> list[list[int]]:\n        # Sort and merge intervals\n        pass',
          cpp: '#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> merge(vector<vector<int>>& intervals) {\n        // Sort and merge intervals\n        return {};\n    }\n};'
        }
      },

      {
        id: 'reverse-linked-list',
        title: 'Reverse Linked List',
        topic: 'Linked Lists',
        difficulty: 'Easy',
        description:
          'Given the head of a singly linked list, reverse the list and return the reversed head.',
        examples: [
          { input: 'head = [1, 2, 3, 4, 5]', output: '[5, 4, 3, 2, 1]' },
          { input: 'head = [1, 2]', output: '[2, 1]' }
        ],
        constraints: ['Number of nodes is in [0, 5000]', '-5000 <= Node.val <= 5000'],
        hints: [
          'Maintain three pointers: prev, curr, and nextTemp.',
          'Point curr.next = prev at each step and advance both pointers.'
        ],
        complexity: { time: 'O(n)', space: 'O(1)' },
        testCases: [
          { label: 'Case 1', input: 'head = [1,2,3,4,5]', expected: '[5,4,3,2,1]' },
          { label: 'Case 2', input: 'head = []', expected: '[]' }
        ],
        starterCode: {
          java: 'class Solution {\n    public ListNode reverseList(ListNode head) {\n        // Iterative pointer reversal\n        return head;\n    }\n}',
          python: 'class Solution:\n    def reverseList(self, head):\n        # Iterative pointer reversal\n        pass',
          cpp: 'class Solution {\npublic:\n    ListNode* reverseList(ListNode* head) {\n        // Iterative pointer reversal\n        return head;\n    }\n};'
        }
      },

      {
        id: 'valid-parentheses',
        title: 'Valid Parentheses',
        topic: 'Stack',
        difficulty: 'Easy',
        description:
          'Given a string s containing only "(", ")", "{", "}", "[" and "]", determine if the input string has valid, properly nested brackets.',
        examples: [
          { input: 's = "()[]{}"', output: 'true' },
          { input: 's = "(]"', output: 'false' }
        ],
        constraints: ['1 <= s.length <= 10^4'],
        hints: [
          'Push opening brackets onto a stack.',
          'When encountering a closing bracket, check if the stack top matches its opening pair.'
        ],
        complexity: { time: 'O(n)', space: 'O(n)' },
        testCases: [
          { label: 'Case 1', input: 's = "()[]{}"', expected: 'true' },
          { label: 'Case 2', input: 's = "([)]"', expected: 'false' }
        ],
        starterCode: {
          java: 'import java.util.*;\n\nclass Solution {\n    public boolean isValid(String s) {\n        // Stack-based bracket check\n        return false;\n    }\n}',
          python: 'class Solution:\n    def isValid(self, s: str) -> bool:\n        # Stack-based bracket check\n        pass',
          cpp: '#include <string>\n#include <stack>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool isValid(string s) {\n        // Stack-based bracket check\n        return false;\n    }\n};'
        }
      },

      {
        id: 'queue-using-stacks',
        title: 'Implement Queue using Stacks',
        topic: 'Queue',
        difficulty: 'Easy',
        description:
          'Implement a First-In-First-Out (FIFO) queue using only two stacks, supporting push, pop, peek, and empty operations.',
        examples: [
          { input: 'push(1), push(2), peek(), pop(), empty()', output: '[null, null, 1, 1, false]' }
        ],
        constraints: ['1 <= x <= 9', 'At most 100 calls will be made.'],
        hints: [
          'Use an input stack for push and an output stack for pop/peek.',
          'Transfer elements from input to output only when output is empty for amortized O(1) operations.'
        ],
        complexity: { time: 'O(1) amortized', space: 'O(n)' },
        testCases: [
          { label: 'Case 1', input: 'push(1), push(2), peek()', expected: '1' },
          { label: 'Case 2', input: 'push(1), pop(), empty()', expected: 'true' }
        ],
        starterCode: {
          java: 'import java.util.*;\n\nclass MyQueue {\n    public void push(int x) { }\n    public int pop() { return 0; }\n    public int peek() { return 0; }\n    public boolean empty() { return true; }\n}',
          python: 'class MyQueue:\n    def __init__(self):\n        self.in_stack = []\n        self.out_stack = []\n\n    def push(self, x: int) -> None:\n        pass',
          cpp: '#include <stack>\nusing namespace std;\n\nclass MyQueue {\npublic:\n    void push(int x) { }\n    int pop() { return 0; }\n    int peek() { return 0; }\n    bool empty() { return true; }\n};'
        }
      },

      {
        id: 'level-order-traversal',
        title: 'Binary Tree Level Order Traversal',
        topic: 'Trees',
        difficulty: 'Medium',
        description:
          'Given the root of a binary tree, return the level order traversal of its nodes’ values (from left to right, level by level).',
        examples: [
          { input: 'root = [3, 9, 20, null, null, 15, 7]', output: '[[3], [9, 20], [15, 7]]' }
        ],
        constraints: ['Number of nodes is in [0, 2000]', '-1000 <= Node.val <= 1000'],
        hints: [
          'Use a Queue (BFS) starting with the root node.',
          'Snapshot queue.size() at the start of each level to group nodes cleanly.'
        ],
        complexity: { time: 'O(n)', space: 'O(n)' },
        testCases: [
          { label: 'Case 1', input: 'root = [3,9,20,null,null,15,7]', expected: '[[3],[9,20],[15,7]]' },
          { label: 'Case 2', input: 'root = [1]', expected: '[[1]]' }
        ],
        starterCode: {
          java: 'import java.util.*;\n\nclass Solution {\n    public List<List<Integer>> levelOrder(TreeNode root) {\n        // BFS with queue\n        return new ArrayList<>();\n    }\n}',
          python: 'class Solution:\n    def levelOrder(self, root):\n        # BFS with deque\n        pass',
          cpp: '#include <vector>\n#include <queue>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> levelOrder(TreeNode* root) {\n        // BFS with queue\n        return {};\n    }\n};'
        }
      },

      {
        id: 'number-of-islands',
        title: 'Number of Islands',
        topic: 'Graphs',
        difficulty: 'Medium',
        description:
          'Given an m x n 2D grid of "1"s (land) and "0"s (water), return the total number of islands surrounded by water.',
        examples: [
          { input: 'grid = [["1","1","0"],["1","1","0"],["0","0","1"]]', output: '2' }
        ],
        constraints: ['1 <= m, n <= 300', 'grid[i][j] is "0" or "1".'],
        hints: [
          'Iterate through each cell; whenever you see "1", increment island count.',
          'Run DFS or BFS to mark all connected land cells as visited.'
        ],
        complexity: { time: 'O(m × n)', space: 'O(m × n)' },
        testCases: [
          { label: 'Case 1', input: '3x3 grid with 2 clusters', expected: '2' },
          { label: 'Case 2', input: 'All water grid', expected: '0' }
        ],
        starterCode: {
          java: 'class Solution {\n    public int numIslands(char[][] grid) {\n        // Graph DFS/BFS flood fill\n        return 0;\n    }\n}',
          python: 'class Solution:\n    def numIslands(self, grid: list[list[str]]) -> int:\n        # Graph DFS/BFS flood fill\n        pass',
          cpp: '#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    int numIslands(vector<vector<char>>& grid) {\n        // Graph DFS/BFS flood fill\n        return 0;\n    }\n};'
        }
      },

      {
        id: 'word-ladder',
        title: 'Word Ladder',
        topic: 'Graphs',
        difficulty: 'Hard',
        description:
          'Given beginWord, endWord, and a dictionary wordList, return the length of the shortest transformation sequence changing one letter at a time.',
        examples: [
          { input: 'beginWord = "hit", endWord = "cog", wordList = ["hot","dot","dog","lot","log","cog"]', output: '5' }
        ],
        constraints: ['1 <= beginWord.length <= 10', '1 <= wordList.length <= 5000'],
        hints: [
          'Model words as graph nodes connected by single-character edits.',
          'Shortest path in an unweighted graph points directly to Breadth-First Search (BFS).'
        ],
        complexity: { time: 'O(M^2 × N)', space: 'O(M × N)' },
        testCases: [
          { label: 'Case 1', input: 'hit -> cog', expected: '5' },
          { label: 'Case 2', input: 'cog missing from wordList', expected: '0' }
        ],
        starterCode: {
          java: 'import java.util.*;\n\nclass Solution {\n    public int ladderLength(String beginWord, String endWord, List<String> wordList) {\n        // Shortest path BFS\n        return 0;\n    }\n}',
          python: 'class Solution:\n    def ladderLength(self, beginWord: str, endWord: str, wordList: list[str]) -> int:\n        # Shortest path BFS\n        pass',
          cpp: '#include <string>\n#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {\n        // Shortest path BFS\n        return 0;\n    }\n};'
        }
      },

      {
        id: 'pow-x-n',
        title: 'Pow(x, n) — Binary Exponentiation',
        topic: 'Recursion',
        difficulty: 'Medium',
        description:
          'Implement pow(x, n), which calculates x raised to the power n (x^n), handling negative exponents efficiently.',
        examples: [
          { input: 'x = 2.0, n = 10', output: '1024.0' },
          { input: 'x = 2.0, n = -2', output: '0.25' }
        ],
        constraints: ['-100.0 < x < 100.0', '-2^31 <= n <= 2^31 - 1'],
        hints: [
          'If n is even, x^n = (x^(n/2))^2.',
          'Be careful with integer overflow when negating n = -2^31.'
        ],
        complexity: { time: 'O(log n)', space: 'O(log n)' },
        testCases: [
          { label: 'Case 1', input: 'x = 2.0, n = 10', expected: '1024.0' },
          { label: 'Case 2', input: 'x = 2.0, n = -2', expected: '0.25' }
        ],
        starterCode: {
          java: 'class Solution {\n    public double myPow(double x, int n) {\n        // Recursive fast exponentiation\n        return 0.0;\n    }\n}',
          python: 'class Solution:\n    def myPow(self, x: float, n: int) -> float:\n        # Recursive fast exponentiation\n        pass',
          cpp: 'class Solution {\npublic:\n    double myPow(double x, int n) {\n        // Recursive fast exponentiation\n        return 0.0;\n    }\n};'
        }
      },

      {
        id: 'n-queens',
        title: 'N-Queens',
        topic: 'Backtracking',
        difficulty: 'Hard',
        description:
          'Place n queens on an n × n chessboard such that no two queens attack each other horizontally, vertically, or diagonally. Return all distinct board configurations.',
        examples: [
          { input: 'n = 4', output: '2 distinct solutions' },
          { input: 'n = 1', output: '[["Q"]]' }
        ],
        constraints: ['1 <= n <= 9'],
        hints: [
          'Place one queen per row and recurse to row + 1.',
          'Track occupied columns, (row - col) diagonals, and (row + col) anti-diagonals in O(1) sets.'
        ],
        complexity: { time: 'O(n!)', space: 'O(n^2)' },
        testCases: [
          { label: 'Case 1', input: 'n = 4', expected: '2 boards' },
          { label: 'Case 2', input: 'n = 1', expected: '[["Q"]]' }
        ],
        starterCode: {
          java: 'import java.util.*;\n\nclass Solution {\n    public List<List<String>> solveNQueens(int n) {\n        // Backtracking row by row\n        return new ArrayList<>();\n    }\n}',
          python: 'class Solution:\n    def solveNQueens(self, n: int) -> list[list[str]]:\n        # Backtracking row by row\n        pass',
          cpp: '#include <vector>\n#include <string>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<string>> solveNQueens(int n) {\n        // Backtracking row by row\n        return {};\n    }\n};'
        }
      },

      {
        id: 'buy-sell-stock',
        title: 'Best Time to Buy and Sell Stock',
        topic: 'Greedy Algorithms',
        difficulty: 'Easy',
        description:
          'Given an array prices where prices[i] is the stock price on day i, maximize your profit by choosing one day to buy and a future day to sell.',
        examples: [
          { input: 'prices = [7, 1, 5, 3, 6, 4]', output: '5', note: 'Buy at 1, sell at 6.' },
          { input: 'prices = [7, 6, 4, 3, 1]', output: '0' }
        ],
        constraints: ['1 <= prices.length <= 10^5', '0 <= prices[i] <= 10^4'],
        hints: [
          'Track the lowest price seen so far as you scan left to right.',
          'At each day, compute profit = price - minPrice and update maxProfit.'
        ],
        complexity: { time: 'O(n)', space: 'O(1)' },
        testCases: [
          { label: 'Case 1', input: 'prices = [7,1,5,3,6,4]', expected: '5' },
          { label: 'Case 2', input: 'prices = [7,6,4,3,1]', expected: '0' }
        ],
        starterCode: {
          java: 'class Solution {\n    public int maxProfit(int[] prices) {\n        // Greedy single-pass tracking\n        return 0;\n    }\n}',
          python: 'class Solution:\n    def maxProfit(self, prices: list[int]) -> int:\n        # Greedy single-pass tracking\n        pass',
          cpp: '#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxProfit(vector<int>& prices) {\n        // Greedy single-pass tracking\n        return 0;\n    }\n};'
        }
      },

      {
        id: 'coin-change-dp',
        title: 'Coin Change (Minimum Coins)',
        topic: 'Dynamic Programming',
        difficulty: 'Hard',
        description:
          'Given an integer array coins representing denominations and an integer amount, return the fewest number of coins needed to make up that amount, or -1 if impossible.',
        examples: [
          { input: 'coins = [1, 2, 5], amount = 11', output: '3', note: '11 = 5 + 5 + 1' },
          { input: 'coins = [2], amount = 3', output: '-1' }
        ],
        constraints: ['1 <= coins.length <= 12', '0 <= amount <= 10^4'],
        hints: [
          'Define dp[x] as the minimum coins needed to reach amount x.',
          'Initialize dp[0] = 0 and all other entries to amount + 1, then iterate over coins.'
        ],
        complexity: { time: 'O(amount × coins)', space: 'O(amount)' },
        testCases: [
          { label: 'Case 1', input: 'coins = [1,2,5], amount = 11', expected: '3' },
          { label: 'Case 2', input: 'coins = [2], amount = 3', expected: '-1' }
        ],
        starterCode: {
          java: 'class Solution {\n    public int coinChange(int[] coins, int amount) {\n        // Bottom-up 1D DP\n        return -1;\n    }\n}',
          python: 'class Solution:\n    def coinChange(self, coins: list[int], amount: int) -> int:\n        # Bottom-up 1D DP\n        pass',
          cpp: '#include <vector>\nusing namespace std;\n\nclass Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        // Bottom-up 1D DP\n        return -1;\n    }\n};'
        }
      }
    ]
  };
})();

/* =====================================================================
   PRACTICEPATH - the full problem list (75 problems)
   Two parts, shown in this order on the page:
     Part 1  Basic programming             (BASIC_TOPICS)   15 problems
     Part 2  Data structures & algorithms  (DSA_TOPICS)     60 problems

   To add a problem: copy any line inside a "problems" list and edit it.
     level   "Easy" | "Medium" | "Hard"
     name    shown on the page (also the progress key - don't rename
             a problem you've already ticked, or its tick is lost)
     source  e.g. "LeetCode 121", "GFG", "NeetCode (LC 271)"
     url     direct link to the problem
     pattern what the problem teaches (`backticks` render as code)
   ===================================================================== */

/* ---------- Part 1: Basic programming ---------- */
const BASIC_TOPICS = [
  {
    title: "Operators & Formulas",
    theory: [],
    problems: [
      { level: "Easy", name: "Convert the Temperature", source: "LeetCode 2469", url: "https://leetcode.com/problems/convert-the-temperature/", pattern: "Formulas and floating point" },
    ],
  },

  {
    title: "Conditionals (If-Else)",
    theory: [],
    problems: [
      { level: "Easy", name: "Count Odd Numbers in an Interval Range", source: "LeetCode 1523", url: "https://leetcode.com/problems/count-odd-numbers-in-an-interval-range/", pattern: "Odd/even conditions" },
      { level: "Easy", name: "Fizz Buzz", source: "LeetCode 412", url: "https://leetcode.com/problems/fizz-buzz/", pattern: "Multiple conditions; order of checks" },
      { level: "Easy", name: "Type of Triangle", source: "LeetCode 3024", url: "https://leetcode.com/problems/type-of-triangle/", pattern: "Else-if chains and logical operators" },
    ],
  },

  {
    title: "Loops & Simulation",
    theory: [],
    problems: [
      { level: "Easy", name: "Richest Customer Wealth", source: "LeetCode 1672", url: "https://leetcode.com/problems/richest-customer-wealth/", pattern: "Nested loops" },
      { level: "Easy", name: "Robot Return to Origin", source: "LeetCode 657", url: "https://leetcode.com/problems/robot-return-to-origin/", pattern: "Loop over characters with counters" },
      { level: "Easy", name: "Water Bottles", source: "LeetCode 1518", url: "https://leetcode.com/problems/water-bottles/", pattern: "While-loop simulation" },
    ],
  },

  {
    title: "Arrays & Strings Fundamentals",
    theory: [],
    problems: [
      { level: "Easy", name: "Running Sum of 1d Array", source: "LeetCode 1480", url: "https://leetcode.com/problems/running-sum-of-1d-array/", pattern: "Single pass with a running total" },
      { level: "Easy", name: "Reverse String", source: "LeetCode 344", url: "https://leetcode.com/problems/reverse-string/", pattern: "Swap from both ends" },
      { level: "Easy", name: "Merge Strings Alternately", source: "LeetCode 1768", url: "https://leetcode.com/problems/merge-strings-alternately/", pattern: "Walk two strings with index control" },
    ],
  },

  {
    title: "Number Logic & Math",
    theory: [
      { title: "Prime number check", url: "https://www.geeksforgeeks.org/dsa/check-for-prime-number/" },
      { title: "LCM of two numbers", url: "https://www.geeksforgeeks.org/dsa/program-to-find-lcm-of-two-numbers/" },
    ],
    problems: [
      { level: "Easy", name: "Fibonacci Number", source: "LeetCode 509", url: "https://leetcode.com/problems/fibonacci-number/", pattern: "Fibonacci series with a loop" },
      { level: "Easy", name: "Prime Number", source: "GFG", url: "https://www.geeksforgeeks.org/problems/prime-number2314/1", pattern: "Primality check up to the square root" },
      { level: "Easy", name: "Palindrome Number", source: "LeetCode 9", url: "https://leetcode.com/problems/palindrome-number/", pattern: "Reversing a number" },
      { level: "Easy", name: "LCM And GCD", source: "GFG", url: "https://www.geeksforgeeks.org/problems/lcm-and-gcd4516/1", pattern: "Euclid's algorithm for GCD; LCM from GCD" },
      { level: "Easy", name: "Plus One", source: "LeetCode 66", url: "https://leetcode.com/problems/plus-one/", pattern: "Digit-by-digit addition with carry" },
    ],
  },
];

/* ---------- Part 2: Data structures & algorithms ---------- */
const DSA_TOPICS = [
  {
    title: "Arrays & Hash Maps",
    theory: [
      { title: "Analysis of Algorithms", url: "https://www.geeksforgeeks.org/dsa/analysis-of-algorithms/" },
      { title: "Array Data Structure", url: "https://www.geeksforgeeks.org/dsa/array-data-structure-guide/" },
      { title: "Prefix Sum Technique", url: "https://www.geeksforgeeks.org/dsa/prefix-sum-array-implementation-applications-competitive-programming/" },
      { title: "Hashing Data Structure", url: "https://www.geeksforgeeks.org/dsa/hashing-data-structure/" },
    ],
    problems: [
      { level: "Easy", name: "Contains Duplicate", source: "LeetCode 217", url: "https://leetcode.com/problems/contains-duplicate/", pattern: "HashSet membership" },
      { level: "Easy", name: "Two Sum", source: "LeetCode 1", url: "https://leetcode.com/problems/two-sum/", pattern: "Hash map complement lookup" },
      { level: "Easy", name: "Move Zeroes", source: "LeetCode 283", url: "https://leetcode.com/problems/move-zeroes/", pattern: "In-place write pointer" },
      { level: "Easy", name: "Majority Element", source: "LeetCode 169", url: "https://leetcode.com/problems/majority-element/", pattern: "Frequency map or Boyer-Moore voting" },
      { level: "Medium", name: "Valid Sudoku", source: "LeetCode 36", url: "https://leetcode.com/problems/valid-sudoku/", pattern: "Hash sets for rows, columns and 3x3 boxes" },
      { level: "Medium", name: "Product of Array Except Self", source: "LeetCode 238", url: "https://leetcode.com/problems/product-of-array-except-self/", pattern: "Prefix and suffix products" },
      { level: "Medium", name: "Longest Consecutive Sequence", source: "LeetCode 128", url: "https://leetcode.com/problems/longest-consecutive-sequence/", pattern: "HashSet; start counting only at sequence starts" },
      { level: "Medium", name: "Subarray Sum Equals K", source: "LeetCode 560", url: "https://leetcode.com/problems/subarray-sum-equals-k/", pattern: "Prefix sum with a hash map of counts" },
    ],
  },

  {
    title: "Strings",
    theory: [
      { title: "String Data Structure", url: "https://www.geeksforgeeks.org/dsa/string-data-structure/" },
    ],
    problems: [
      { level: "Easy", name: "Valid Anagram", source: "LeetCode 242", url: "https://leetcode.com/problems/valid-anagram/", pattern: "Character frequency count" },
      { level: "Easy", name: "Valid Palindrome", source: "LeetCode 125", url: "https://leetcode.com/problems/valid-palindrome/", pattern: "Two pointers; skip non-alphanumeric characters" },
      { level: "Medium", name: "Group Anagrams", source: "LeetCode 49", url: "https://leetcode.com/problems/group-anagrams/", pattern: "Hash map with canonical key" },
      { level: "Medium", name: "Longest Palindromic Substring", source: "LeetCode 5", url: "https://leetcode.com/problems/longest-palindromic-substring/", pattern: "Expand around each center" },
    ],
  },

  {
    title: "Two Pointers",
    theory: [
      { title: "Two Pointers Technique", url: "https://www.geeksforgeeks.org/dsa/two-pointers-technique/" },
    ],
    problems: [
      { level: "Easy", name: "Merge Sorted Array", source: "LeetCode 88", url: "https://leetcode.com/problems/merge-sorted-array/", pattern: "Fill from the back with two pointers" },
      { level: "Medium", name: "Two Sum II - Input Array Is Sorted", source: "LeetCode 167", url: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/", pattern: "Pointers at both ends; move by comparing sums" },
      { level: "Medium", name: "Container With Most Water", source: "LeetCode 11", url: "https://leetcode.com/problems/container-with-most-water/", pattern: "Move the pointer at the shorter line" },
      { level: "Medium", name: "Sort Colors", source: "LeetCode 75", url: "https://leetcode.com/problems/sort-colors/", pattern: "Three pointers (Dutch national flag)" },
      { level: "Medium", name: "3Sum", source: "LeetCode 15", url: "https://leetcode.com/problems/3sum/", pattern: "Sorting plus two pointers; skip duplicates" },
      { level: "Hard", name: "Trapping Rain Water", source: "LeetCode 42", url: "https://leetcode.com/problems/trapping-rain-water/", pattern: "Two pointers tracking left and right max heights" },
    ],
  },

  {
    title: "Sliding Window",
    theory: [
      { title: "Window Sliding Technique", url: "https://www.geeksforgeeks.org/dsa/window-sliding-technique/" },
    ],
    problems: [
      { level: "Easy", name: "Best Time to Buy and Sell Stock", source: "LeetCode 121", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/", pattern: "Track minimum price so far" },
      { level: "Medium", name: "Longest Substring Without Repeating Characters", source: "LeetCode 3", url: "https://leetcode.com/problems/longest-substring-without-repeating-characters/", pattern: "Variable sliding window" },
      { level: "Medium", name: "Permutation in String", source: "LeetCode 567", url: "https://leetcode.com/problems/permutation-in-string/", pattern: "Fixed-size window comparing frequency counts" },
    ],
  },

  {
    title: "Binary Search",
    theory: [
      { title: "Binary Search", url: "https://www.geeksforgeeks.org/dsa/binary-search/" },
    ],
    problems: [
      { level: "Easy", name: "Binary Search", source: "LeetCode 704", url: "https://leetcode.com/problems/binary-search/", pattern: "Classic low/high/mid loop" },
      { level: "Easy", name: "Search Insert Position", source: "LeetCode 35", url: "https://leetcode.com/problems/search-insert-position/", pattern: "Lower-bound binary search" },
      { level: "Medium", name: "Search a 2D Matrix", source: "LeetCode 74", url: "https://leetcode.com/problems/search-a-2d-matrix/", pattern: "Treat the matrix as one sorted array" },
      { level: "Medium", name: "Find Minimum in Rotated Sorted Array", source: "LeetCode 153", url: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/", pattern: "Compare middle with right boundary" },
      { level: "Medium", name: "Search in Rotated Sorted Array", source: "LeetCode 33", url: "https://leetcode.com/problems/search-in-rotated-sorted-array/", pattern: "Modified binary search" },
      { level: "Medium", name: "Koko Eating Bananas", source: "LeetCode 875", url: "https://leetcode.com/problems/koko-eating-bananas/", pattern: "Binary search on the answer" },
    ],
  },

  {
    title: "Stack",
    theory: [
      { title: "Stack Data Structure", url: "https://www.geeksforgeeks.org/dsa/stack-data-structure/" },
    ],
    problems: [
      { level: "Easy", name: "Valid Parentheses", source: "LeetCode 20", url: "https://leetcode.com/problems/valid-parentheses/", pattern: "Stack matching" },
      { level: "Medium", name: "Evaluate Reverse Polish Notation", source: "LeetCode 150", url: "https://leetcode.com/problems/evaluate-reverse-polish-notation/", pattern: "Push operands; pop two on each operator" },
      { level: "Medium", name: "Min Stack", source: "LeetCode 155", url: "https://leetcode.com/problems/min-stack/", pattern: "Stack storing the running minimum alongside each value" },
      { level: "Medium", name: "Daily Temperatures", source: "LeetCode 739", url: "https://leetcode.com/problems/daily-temperatures/", pattern: "Monotonic decreasing stack of indices" },
    ],
  },

  {
    title: "Linked List",
    theory: [
      { title: "Linked List Data Structure", url: "https://www.geeksforgeeks.org/dsa/linked-list-data-structure/" },
    ],
    problems: [
      { level: "Easy", name: "Middle of the Linked List", source: "LeetCode 876", url: "https://leetcode.com/problems/middle-of-the-linked-list/", pattern: "Slow and fast pointers; slow ends at the middle" },
      { level: "Easy", name: "Reverse Linked List", source: "LeetCode 206", url: "https://leetcode.com/problems/reverse-linked-list/", pattern: "Iterative pointer reversal" },
      { level: "Easy", name: "Merge Two Sorted Lists", source: "LeetCode 21", url: "https://leetcode.com/problems/merge-two-sorted-lists/", pattern: "Dummy node and pointer manipulation" },
      { level: "Easy", name: "Linked List Cycle", source: "LeetCode 141", url: "https://leetcode.com/problems/linked-list-cycle/", pattern: "Floyd's slow and fast pointers" },
      { level: "Medium", name: "Remove Nth Node From End of List", source: "LeetCode 19", url: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/", pattern: "Two pointers with a fixed gap" },
      { level: "Medium", name: "Add Two Numbers", source: "LeetCode 2", url: "https://leetcode.com/problems/add-two-numbers/", pattern: "Walk both lists with a carry; dummy node" },
    ],
  },

  {
    title: "Trees",
    theory: [
      { title: "Introduction to Binary Trees", url: "https://www.geeksforgeeks.org/dsa/introduction-to-binary-tree/" },
      { title: "Tree Data Structure", url: "https://www.geeksforgeeks.org/dsa/tree-data-structure/" },
    ],
    problems: [
      { level: "Easy", name: "Maximum Depth of Binary Tree", source: "LeetCode 104", url: "https://leetcode.com/problems/maximum-depth-of-binary-tree/", pattern: "Recursive height calculation" },
      { level: "Easy", name: "Invert Binary Tree", source: "LeetCode 226", url: "https://leetcode.com/problems/invert-binary-tree/", pattern: "Swap left and right children recursively" },
      { level: "Easy", name: "Binary Tree Inorder Traversal", source: "LeetCode 94", url: "https://leetcode.com/problems/binary-tree-inorder-traversal/", pattern: "DFS traversal; recursive and iterative with a stack" },
      { level: "Medium", name: "Binary Tree Level Order Traversal", source: "LeetCode 102", url: "https://leetcode.com/problems/binary-tree-level-order-traversal/", pattern: "BFS using a queue" },
      { level: "Medium", name: "Validate Binary Search Tree", source: "LeetCode 98", url: "https://leetcode.com/problems/validate-binary-search-tree/", pattern: "Pass down lower and upper bounds" },
    ],
  },

  {
    title: "Graphs",
    theory: [
      { title: "Introduction to Graphs", url: "https://www.geeksforgeeks.org/dsa/introduction-to-graphs-data-structure-and-algorithm-tutorials/" },
    ],
    problems: [
      { level: "Easy", name: "Flood Fill", source: "LeetCode 733", url: "https://leetcode.com/problems/flood-fill/", pattern: "DFS or BFS on a grid" },
      { level: "Medium", name: "Number of Islands", source: "LeetCode 200", url: "https://leetcode.com/problems/number-of-islands/", pattern: "DFS or BFS flood fill; count components" },
      { level: "Medium", name: "Rotting Oranges", source: "LeetCode 994", url: "https://leetcode.com/problems/rotting-oranges/", pattern: "Multi-source BFS by levels" },
    ],
  },

  {
    title: "Recursion & Backtracking",
    theory: [
      { title: "Introduction to Recursion", url: "https://www.geeksforgeeks.org/dsa/introduction-to-recursion-2/" },
      { title: "Backtracking", url: "https://www.geeksforgeeks.org/dsa/backtracking-algorithms/" },
    ],
    problems: [
      { level: "Medium", name: "Subsets", source: "LeetCode 78", url: "https://leetcode.com/problems/subsets/", pattern: "Include or exclude each element" },
      { level: "Medium", name: "Permutations", source: "LeetCode 46", url: "https://leetcode.com/problems/permutations/", pattern: "Choose an unused element, recurse, undo" },
      { level: "Medium", name: "Combination Sum", source: "LeetCode 39", url: "https://leetcode.com/problems/combination-sum/", pattern: "Choose with reuse or move on" },
    ],
  },

  {
    title: "Dynamic Programming",
    theory: [
      { title: "Introduction to Dynamic Programming", url: "https://www.geeksforgeeks.org/dsa/introduction-to-dynamic-programming-data-structures-and-algorithm-tutorials/" },
    ],
    problems: [
      { level: "Easy", name: "Climbing Stairs", source: "LeetCode 70", url: "https://leetcode.com/problems/climbing-stairs/", pattern: "One-dimensional DP recurrence" },
      { level: "Medium", name: "House Robber", source: "LeetCode 198", url: "https://leetcode.com/problems/house-robber/", pattern: "Take-or-skip state transition" },
      { level: "Medium", name: "Maximum Subarray", source: "LeetCode 53", url: "https://leetcode.com/problems/maximum-subarray/", pattern: "Kadane's algorithm" },
      { level: "Medium", name: "Maximum Product Subarray", source: "LeetCode 152", url: "https://leetcode.com/problems/maximum-product-subarray/", pattern: "Track current maximum and minimum products" },
      { level: "Medium", name: "Coin Change", source: "LeetCode 322", url: "https://leetcode.com/problems/coin-change/", pattern: "Unbounded knapsack / minimum coins DP" },
    ],
  },

  {
    title: "Heap",
    theory: [],
    problems: [
      { level: "Medium", name: "Kth Largest Element in an Array", source: "LeetCode 215", url: "https://leetcode.com/problems/kth-largest-element-in-an-array/", pattern: "Min-heap of size k" },
      { level: "Medium", name: "K Closest Points to Origin", source: "LeetCode 973", url: "https://leetcode.com/problems/k-closest-points-to-origin/", pattern: "Heap keyed on distance; top-k selection" },
      { level: "Medium", name: "Top K Frequent Elements", source: "LeetCode 347", url: "https://leetcode.com/problems/top-k-frequent-elements/", pattern: "Frequency map plus bucket sort or heap" },
    ],
  },
  {
    title: "Matrix",
    theory: [],
    problems: [
      { level: "Medium", name: "Rotate Image", source: "LeetCode 48", url: "https://leetcode.com/problems/rotate-image/", pattern: "Transpose, then reverse rows" },
      { level: "Medium", name: "Spiral Matrix", source: "LeetCode 54", url: "https://leetcode.com/problems/spiral-matrix/", pattern: "Shrink four boundaries" },
    ],
  },

  {
    title: "Bit Manipulation",
    theory: [
      { title: "Bitwise Algorithms", url: "https://www.geeksforgeeks.org/dsa/bitwise-algorithms/" },
    ],
    problems: [
      { level: "Easy", name: "Missing Number", source: "LeetCode 268", url: "https://leetcode.com/problems/missing-number/", pattern: "Sum formula or XOR" },
      { level: "Easy", name: "Number of 1 Bits", source: "LeetCode 191", url: "https://leetcode.com/problems/number-of-1-bits/", pattern: "Brian Kernighan's algorithm" },
    ],
  },
];

/* ---------- The two parts, in page order ---------- */
const SECTIONS = [
  {
    id: "basics",
    label: "Part 1",
    title: "Basic programming",
    blurb: "Loops, conditions, number logic and simple arrays and strings.",
    topics: BASIC_TOPICS,
  },
  {
    id: "dsa",
    label: "Part 2",
    title: "Data structures & algorithms",
    blurb: "Arrays and hashing through graphs and dynamic programming: the core interview patterns.",
    topics: DSA_TOPICS,
  },
];

// Export for use in tests or other tools.
if (typeof module !== "undefined" && module.exports) {
  module.exports = SECTIONS;
}

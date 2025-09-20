# Problem 1: Three Ways to Sum to n

## Overview
This problem requires implementing three unique approaches to calculate the sum of all integers from 1 to n.

**Input**: `n` - any integer  
**Output**: Sum of integers from 1 to n (e.g., `sum_to_n(5) = 1 + 2 + 3 + 4 + 5 = 15`)

## Three Approaches Implemented

### Approach A: Iterative
- Uses a for loop to iterate from 1 to n
- Time Complexity: O(n)
- Space Complexity: O(1)

### Approach B: Recursive
- Uses recursion with base cases
- Time Complexity: O(n)
- Space Complexity: O(n) due to call stack

### Approach C: Mathematical Formula
- Uses Gauss's formula: `n(n+1)/2`
- Time Complexity: O(1)
- Space Complexity: O(1)

## How to Run

### Prerequisites
- Node.js installed on your system
- Terminal/Command Prompt access

### Steps

1. **Navigate to the problem directory:**
   ```bash
   cd /assignment/problem1
   ```

2. **Run the solution:**
   ```bash
   node solution.js
   ```

### Expected Output

The program will display:

1. **Test Results Table**: Shows results for various test cases (n = 0, 1, 5, 10, 100, -5)
2. **Verification Section**: Confirms all three approaches produce identical results
3. **Detailed Example**: Step-by-step calculation for n = 5
4. **Performance Test**: Execution time comparison for n = 10,000

### Sample Output
```
=== Problem 1: Three ways to sum to n ===

Test Results:
n	Approach A (Iterative)	Approach B (Recursive)	Approach C (Formula)
0	0			0			0
1	1			1			1
5	15			15			15
10	55			55			55
100	5050			5050			5050
-5	0			0			0

=== Verification ===
All three methods should produce the same results for each input.
Approach A: Iterative approach using for loop
Approach B: Recursive approach with base cases
Approach C: Mathematical formula n(n+1)/2

=== Detailed Example: n = 5 ===
Expected: 1 + 2 + 3 + 4 + 5 = 15
Approach A result: 15
Approach B result: 15
Approach C result: 15

=== Performance Test (n = 10000) ===
Approach A (Iterative): 0.123ms
Approach B (Recursive): 2.456ms
Approach C (Formula): 0.001ms
All approaches produce same result: true
Result: 50005000
```

## Files in this Directory

- `solution.js` - Complete implementation with test cases and performance comparison
- `requirement.txt` - Original problem requirements
- `README.md` - This guide

## Verification

All three approaches are mathematically equivalent and should produce identical results for any valid input. The solution includes comprehensive test cases to verify correctness across different scenarios including edge cases like negative numbers and zero.

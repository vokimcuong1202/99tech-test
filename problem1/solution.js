// Problem 1: Three ways to sum to n
// Three unique implementations of sum_to_n function

// Approach 1: Iterative approach using a for loop
var sum_to_n_a = function(n) {
    if (n < 0) return 0; // Handle negative numbers
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
};

// Approach 2: Recursive approach
var sum_to_n_b = function(n) {
    if (n <= 0) return 0; // Base case for non-positive numbers
    if (n === 1) return 1; // Base case
    return n + sum_to_n_b(n - 1);
};

// Approach 3: Mathematical formula (Gauss's formula) - (Refer to the formula on ChatGPT)
var sum_to_n_c = function(n) {
    if (n < 0) return 0; // Handle negative numbers
    return (n * (n + 1)) / 2;
};

// Test cases
const testCases = [0, 1, 5, 10, 100, -5];

console.log("Test Results:");
console.log("n\Approach A (Iterative)\tApproach B (Recursive)\tApproach C (Formula)"); // header
// body
testCases.forEach(n => {
    const resultA = sum_to_n_a(n);
    const resultB = sum_to_n_b(n);
    const resultC = sum_to_n_c(n);
    
    console.log(`${n}\t${resultA}\t\t\t${resultB}\t\t\t${resultC}`);
});

console.log("\n=== Verification ===");
console.log("All three approaches should produce the same results for each input.");
console.log("Approach A: Iterative approach using for loop");
console.log("Approach B: Recursive approach with base cases");
console.log("Approach C: Mathematical formula n(n+1)/2");

// Additional verification
console.log("\n=== Detailed Example: n = 5 ===");
console.log("Expected: 1 + 2 + 3 + 4 + 5 = 15");
console.log(`Approach A result: ${sum_to_n_a(5)}`);
console.log(`Approach B result: ${sum_to_n_b(5)}`);
console.log(`Approach C result: ${sum_to_n_c(5)}`);

// Performance comparison for larger numbers
console.log("\n=== Performance Test (n = 10000) ===");
const largeN = 10000;

console.time("Approach A (Iterative)");
const resultA = sum_to_n_a(largeN);
console.timeEnd("Approach A (Iterative)");

console.time("Approach B (Recursive)");
const resultB = sum_to_n_b(largeN);
console.timeEnd("Approach B (Recursive)");

console.time("Approach C (Formula)");
const resultC = sum_to_n_c(largeN);
console.timeEnd("Approach C (Formula)");

console.log(`All aproaches produce same result: ${resultA === resultB && resultB === resultC}`);
console.log(`Result: ${resultA}`);

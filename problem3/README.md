# React TypeScript Code Review: Wallet Balance Component

### 1. Runtime Error - Undefined Variable Reference

**Problem:**
```typescript
const balancePriority = getPriority(balance.blockchain);
if (lhsPriority > -99) {  // lhsPriority is undefined!
```

**Impact:** 
- **Critical:** Immediate runtime failure with ReferenceError
- Application crashes when component renders
- Complete loss of functionality

**Solution:**
```typescript
const balancePriority = getPriority(balance.blockchain);
if (balancePriority > -99) {  // Use the correct variable name
```

### 2. Broken Filter Logic - Inverted Condition

**Problem:**
```typescript
if (lhsPriority > -99) {
   if (balance.amount <= 0) {
     return true;  // Returns true for zero/negative amounts!
   }
}
return false  // Always returns false for valid priorities
```

**Impact:**
- **Critical:** Only shows zero/negative balances instead of positive ones
- Completely wrong data display
- Users see empty or incorrect wallet information

**Solution:**
```typescript
const balancePriority = getPriority(balance.blockchain);
return balancePriority > -99 && balance.amount > 0;  // Show valid priorities with positive amounts
```

### 3. Incomplete Sort Function - Missing Return Statement

**Problem:**
```typescript
.sort((lhs: WalletBalance, rhs: WalletBalance) => {
  const leftPriority = getPriority(lhs.blockchain);
  const rightPriority = getPriority(rhs.blockchain);
  if (leftPriority > rightPriority) {
    return -1;
  } else if (rightPriority > leftPriority) {
    return 1;
  }
  // Missing return 0 for equal priorities!
});
```

**Impact:**
- **High:** Unpredictable sorting behavior for equal priorities
- Inconsistent UI ordering
- Poor user experience with random item positions

**Solution:**
```typescript
.sort((lhs: WalletBalance, rhs: WalletBalance) => {
  const leftPriority = getPriority(lhs.blockchain);
  const rightPriority = getPriority(rhs.blockchain);
  return rightPriority - leftPriority;  // Simplified and complete
});
```

### 4. Type Safety Violations

**Problem:**
```typescript
interface WalletBalance {
  currency: string;
  amount: number;
  // Missing blockchain property but used in code!
}

const getPriority = (blockchain: any): number => {  // Using 'any' type
```

**Impact:**
- **High:** TypeScript compilation errors
- Loss of type safety and IDE support
- Runtime errors when accessing undefined properties

**Solution:**
```typescript
interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: string;  // Add missing property
}

const getPriority = (blockchain: string): number => {  // Proper typing
```

### 5. Performance Anti-pattern - Multiple Array Iterations

**Problem:**
```typescript
const sortedBalances = useMemo(() => { /* filter + sort */ }, [balances, prices]);
const formattedBalances = sortedBalances.map(/* format */);  // Unused variable!
const rows = sortedBalances.map(/* create rows */);  // Another iteration
```

**Impact:**
- **Medium:** O(3n) complexity instead of O(n)
- Performance degradation with large datasets
- Unnecessary memory allocation for unused variables

**Solution:**
```typescript
const processedBalances = useMemo(() => {
  return balances
    .filter(balance => getPriority(balance.blockchain) > -99 && balance.amount > 0)
    .sort((a, b) => getPriority(b.blockchain) - getPriority(a.blockchain))
    .map(balance => ({
      ...balance,
      formatted: balance.amount.toFixed(2),
      usdValue: (prices[balance.currency] || 0) * balance.amount
    }));
}, [balances, prices]);
```

### 6. React Anti-pattern - Array Index as Key

**Problem:**
```typescript
const rows = sortedBalances.map((balance, index) => (
  <WalletRow key={index} />  // Using array index as key
));
```

**Impact:**
- **Medium:** React reconciliation issues
- Potential rendering bugs when list changes
- Performance problems with list updates

**Solution:**
```typescript
const rows = processedBalances.map(balance => (
  <WalletRow key={`${balance.blockchain}-${balance.currency}`} />
));
```

### 7. Missing Error Handling

**Problem:**
```typescript
const usdValue = prices[balance.currency] * balance.amount;  // No null check!
```

**Impact:**
- **Medium:** NaN values when price is undefined
- Incorrect USD calculations displayed to users
- Potential UI display issues

**Solution:**
```typescript
const usdValue = (prices[balance.currency] || 0) * balance.amount;
```

### 8. Incorrect useMemo Dependencies

**Problem:**
```typescript
const sortedBalances = useMemo(() => {
  // Only uses balances, not prices
}, [balances, prices]);  // Unnecessary dependency!
```

**Impact:**
- **Low:** Unnecessary re-computations when prices change
- Performance overhead
- Confusing code maintenance

**Solution:**
```typescript
const sortedBalances = useMemo(() => {
  // Only depends on balances
}, [balances]);
```

### 9. Code Organization Issues

**Problem:**
```typescript
const getPriority = (blockchain: any): number => {
  switch (blockchain) {  // Hard-coded values inside component
    case 'Osmosis': return 100;
    // ... more cases
  }
}
```

**Impact:**
- **Low:** Poor maintainability
- Function recreated on every render
- Hard to modify priority values

**Solution:**
```typescript
const BLOCKCHAIN_PRIORITIES = {
  'Osmosis': 100,
  'Ethereum': 50,
  'Arbitrum': 30,
  'Zilliqa': 20,
  'Neo': 20,
} as const;

const getPriority = (blockchain: string): number => {
  return BLOCKCHAIN_PRIORITIES[blockchain] ?? -99;
};
```

### 10. Missing Imports and Dependencies

**Problem:**
```typescript
// Missing imports
const WalletPage: React.FC<Props> = (props: Props) => {
  const sortedBalances = useMemo(() => {  // useMemo not imported!
```

**Impact:**
- **Critical:** Compilation errors
- Code won't run at all
- Missing type definitions

**Solution:**
```typescript
import React, { useMemo } from 'react';
```

### 11. Poor Naming Conventions

**Problem:**
```typescript
.sort((lhs: WalletBalance, rhs: WalletBalance) => {
  const leftPriority = getPriority(lhs.blockchain);
  const rightPriority = getPriority(rhs.blockchain);
  // ... comparison logic
});

// Also inconsistent variable naming
const { children, ...rest } = props;  // 'rest' is vague
```

**Impact:**
- **Low:** Poor code readability and maintainability
- Confusing variable names make code harder to understand
- `lhs` and `rhs` are not descriptive for wallet balance comparison
- `rest` doesn't clearly indicate what properties are being spread
- Makes code review and debugging more difficult

**Solution:**
```typescript
.sort((leftBalance: WalletBalance, rightBalance: WalletBalance) => {
  const leftPriority = getPriority(leftBalance.blockchain);
  const rightPriority = getPriority(rightBalance.blockchain);
  return rightPriority - leftPriority;
});

// More descriptive variable names
const { children, ...otherProps } = props;  // or ...boxProps, ...additionalProps
```

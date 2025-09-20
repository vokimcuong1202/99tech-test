import React, { useMemo } from 'react';

// Complete type definitions
interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: string; // Added missing blockchain property
}

interface FormattedWalletBalance extends WalletBalance {
  formatted: string;
  usdValue: number;
}

interface BoxProps {
  className?: string;
  [key: string]: any;
}

interface Props extends BoxProps {
  children?: React.ReactNode;
}

// Constants outside component for better performance and maintainability
const BLOCKCHAIN_PRIORITIES: Record<string, number> = {
  'Osmosis': 100,
  'Ethereum': 50,
  'Arbitrum': 30,
  'Zilliqa': 20,
  'Neo': 20,
} as const;

const getPriority = (blockchain: string): number => {
  return BLOCKCHAIN_PRIORITIES[blockchain] ?? -99;
};

// Mock hooks (would be implemented elsewhere)
const useWalletBalances = (): WalletBalance[] => [];
const usePrices = (): Record<string, number> => ({});

// Mock WalletRow component
const WalletRow: React.FC<{
  className?: string;
  amount: number;
  usdValue: number;
  formattedAmount: string;
}> = ({ className, amount, usdValue, formattedAmount }) => (
  <div className={className}>
    <span>Amount: {formattedAmount}</span>
    <span>USD Value: ${usdValue.toFixed(2)}</span>
  </div>
);

const WalletPage: React.FC<Props> = ({ children, ...otherProps }) => {
  const balances = useWalletBalances();
  const prices = usePrices();

  // Single optimized processing pipeline - combines filter, sort, and map
  const processedBalances = useMemo(() => {
    return balances
      .filter((balance: WalletBalance) => {
        const balancePriority = getPriority(balance.blockchain);
        return balancePriority > -99 && balance.amount > 0; // Fixed filter logic
      })
      .sort((leftBalance: WalletBalance, rightBalance: WalletBalance) => {
        const leftPriority = getPriority(leftBalance.blockchain);
        const rightPriority = getPriority(rightBalance.blockchain);
        return rightPriority - leftPriority; // Simplified and complete sort
      })
      .map((balance: WalletBalance): FormattedWalletBalance => {
        const usdValue = (prices[balance.currency] ?? 0) * balance.amount; // Added null check
        return {
          ...balance,
          formatted: balance.amount.toFixed(2),
          usdValue,
        };
      });
  }, [balances, prices]);

  // Optimized row rendering with proper keys
  const rows = useMemo(() => {
    return processedBalances.map((balance: FormattedWalletBalance) => (
      <WalletRow
        key={`${balance.blockchain}-${balance.currency}`} // Fixed: unique composite key
        className="wallet-row"
        amount={balance.amount}
        usdValue={balance.usdValue}
        formattedAmount={balance.formatted}
      />
    ));
  }, [processedBalances]);

  return <div {...otherProps}>{rows}</div>;
};

export default WalletPage;

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { currencyService } from '@/services/currencyService'

export const useTokenPrices = () => {
  return useQuery({
    queryKey: ['tokenPrices'],
    queryFn: () => currencyService.getTokenPrices(),
    staleTime: 5 * 60 * 1000, // 5 minutes
    refetchInterval: 5 * 60 * 1000, // Refetch every 5 minutes
  })
}

export const useExchangeRates = (baseCurrency: string) => {
  return useQuery({
    queryKey: ['exchangeRates', baseCurrency],
    queryFn: () => currencyService.getExchangeRates(baseCurrency),
    enabled: !!baseCurrency,
    staleTime: 2 * 60 * 1000, // 2 minutes
  })
}

export const useSwapQuote = (
  fromCurrency: string,
  toCurrency: string,
  amount: number,
  enabled: boolean = true
) => {
  return useQuery({
    queryKey: ['swapQuote', fromCurrency, toCurrency, amount],
    queryFn: () => currencyService.getSwapQuote(fromCurrency, toCurrency, amount),
    enabled: enabled && !!fromCurrency && !!toCurrency && amount > 0,
    staleTime: 30 * 1000, // 30 seconds
    retry: 2,
  })
}

export const useExecuteSwap = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: () => currencyService.executeSwap(),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['tokenPrices'] })
      queryClient.invalidateQueries({ queryKey: ['exchangeRates'] })
    },
    onError: (error) => {
      console.error('Swap execution failed:', error)
    },
  })
}
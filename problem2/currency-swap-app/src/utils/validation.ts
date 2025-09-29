import { z } from 'zod'

export const currencySwapSchema = z.object({
  fromCurrency: z.string().min(1, 'Please select a currency to swap from'),
  toCurrency: z.string().min(1, 'Please select a currency to swap to'),
  fromAmount: z
    .number({ message: 'Amount must be a number' })
    .min(0.000001, 'Amount must be at least 0.000001')
    .max(1000000, 'Amount cannot exceed 1,000,000'),
}).refine(
  (data) => data.fromCurrency !== data.toCurrency,
  {
    message: 'From and To currencies must be different',
    path: ['toCurrency'],
  }
)

export type CurrencySwapFormData = z.infer<typeof currencySwapSchema>

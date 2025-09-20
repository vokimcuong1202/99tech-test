export interface Currency {
  code: string
  name: string
  symbol: string
  flag: string
  iconUrl?: string
  price?: number
}

export interface TokenPrice {
  currency: string
  price: number
  date: string
}

export interface SwitcheoApiResponse {
  currency: string
  date: string
  price: number
}

export interface ExchangeRate {
  currency: string
  rate: number
  timestamp: string
}

export interface CurrencySwapForm {
  fromCurrency: string
  toCurrency: string
  fromAmount: number
  toAmount: number
}

export interface SwapQuote {
  fromCurrency: string
  toCurrency: string
  inputAmount: number
  outputAmount: number
  exchangeRate: number
  fee: number
  timestamp: string
  validUntil: string
}

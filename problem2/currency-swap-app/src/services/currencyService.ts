import axios from 'axios'
import type { ExchangeRate, SwapQuote, TokenPrice, SwitcheoApiResponse } from '@/types/currency'

const PRICES_API_URL = 'https://interview.switcheo.com/prices.json'
const TOKEN_ICONS_BASE_URL = 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens'

class CurrencyService {
  private tokenPrices: TokenPrice[] = []
  private lastFetchTime: number = 0
  private readonly CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

  async getTokenPrices(): Promise<TokenPrice[]> {
    const now = Date.now()
    
    // Return cached data if still valid
    if (this.tokenPrices.length > 0 && (now - this.lastFetchTime) < this.CACHE_DURATION) {
      return this.tokenPrices
    }

    try {
      const response = await axios.get<SwitcheoApiResponse[]>(PRICES_API_URL)
      const rawPrices = response.data
      
      // Process and deduplicate prices (keep latest for each currency)
      const priceMap = new Map<string, TokenPrice>()
      
      rawPrices.forEach((item: SwitcheoApiResponse) => {
        const existing = priceMap.get(item.currency)
        if (!existing || new Date(item.date) > new Date(existing.date)) {
          priceMap.set(item.currency, {
            currency: item.currency,
            price: item.price,
            date: item.date
          })
        }
      })
      
      this.tokenPrices = Array.from(priceMap.values())
      this.lastFetchTime = now
      
      return this.tokenPrices
    } catch (error) {
      console.error('Error fetching token prices:', error)
      throw new Error('Failed to fetch token prices')
    }
  }

  async getExchangeRates(baseCurrency: string): Promise<ExchangeRate[]> {
    try {
      const prices = await this.getTokenPrices()
      const basePrice = prices.find(p => p.currency === baseCurrency)
      
      if (!basePrice) {
        throw new Error(`Base currency ${baseCurrency} not found`)
      }
      
      return prices
        .filter(p => p.currency !== baseCurrency)
        .map(token => ({
          currency: token.currency,
          rate: token.price / basePrice.price,
          timestamp: token.date
        }))
    } catch (error) {
      console.error('Error calculating exchange rates:', error)
      throw new Error('Failed to calculate exchange rates')
    }
  }

  async getSwapQuote(
    fromCurrency: string,
    toCurrency: string,
    amount: number
  ): Promise<SwapQuote> {
    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const prices = await this.getTokenPrices()
      const fromPrice = prices.find(p => p.currency === fromCurrency)
      const toPrice = prices.find(p => p.currency === toCurrency)
      
      if (!fromPrice || !toPrice) {
        throw new Error(`Currency not found: ${!fromPrice ? fromCurrency : toCurrency}`)
      }
      
      // Calculate exchange rate
      const exchangeRate = toPrice.price / fromPrice.price
      const outputAmount = amount * exchangeRate
      
      // Calculate fee (0.1% of output amount)
      const fee = outputAmount * 0.001
      const finalAmount = outputAmount - fee
      
      return {
        fromCurrency,
        toCurrency,
        inputAmount: amount,
        outputAmount: finalAmount,
        exchangeRate,
        fee,
        timestamp: new Date().toISOString(),
        validUntil: new Date(Date.now() + 5 * 60 * 1000).toISOString() // 5 minutes
      }
    } catch (error) {
      console.error('Error getting swap quote:', error)
      throw new Error('Failed to get swap quote')
    }
  }

  async executeSwap(): Promise<{ success: boolean; transactionId?: string }> {
    try {
      // Simulate API delay with loading indicator
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Simulate random success/failure (90% success rate)
      const success = Math.random() > 0.1
      
      if (success) {
        return {
          success: true,
          transactionId: `tx_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        }
      } else {
        throw new Error('Transaction failed')
      }
    } catch (error) {
      console.error('Error executing swap:', error)
      throw new Error('Failed to execute swap')
    }
  }

  getTokenIconUrl(currency: string): string {
    return `${TOKEN_ICONS_BASE_URL}/${currency}.svg`
  }
}

export const currencyService = new CurrencyService()
import type { Currency } from '@/types/currency'

// Popular tokens from Switcheo with their metadata
export const CURRENCIES: Currency[] = [
  { 
    code: 'USD', 
    name: 'US Dollar', 
    symbol: '$', 
    flag: '🇺🇸',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/USD.svg'
  },
  { 
    code: 'USDC', 
    name: 'USD Coin', 
    symbol: '$', 
    flag: '💵',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/USDC.svg'
  },
  { 
    code: 'ETH', 
    name: 'Ethereum', 
    symbol: 'Ξ', 
    flag: '🔷',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/ETH.svg'
  },
  { 
    code: 'ATOM', 
    name: 'Cosmos', 
    symbol: 'ATOM', 
    flag: '🌌',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/ATOM.svg'
  },
  { 
    code: 'BUSD', 
    name: 'Binance USD', 
    symbol: '$', 
    flag: '🟡',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/BUSD.svg'
  },
  { 
    code: 'LUNA', 
    name: 'Terra Luna', 
    symbol: 'LUNA', 
    flag: '🌙',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/LUNA.svg'
  },
  { 
    code: 'KUJI', 
    name: 'Kujira', 
    symbol: 'KUJI', 
    flag: '🐋',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/KUJI.svg'
  },
  { 
    code: 'EVMOS', 
    name: 'Evmos', 
    symbol: 'EVMOS', 
    flag: '⚡',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/EVMOS.svg'
  },
  { 
    code: 'IRIS', 
    name: 'IRISnet', 
    symbol: 'IRIS', 
    flag: '🌸',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/IRIS.svg'
  },
  { 
    code: 'STRD', 
    name: 'Stride', 
    symbol: 'STRD', 
    flag: '🚶',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/STRD.svg'
  },
  { 
    code: 'IBCX', 
    name: 'IBCX', 
    symbol: 'IBCX', 
    flag: '🔗',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/IBCX.svg'
  },
  { 
    code: 'RATOM', 
    name: 'Staked ATOM', 
    symbol: 'rATOM', 
    flag: '🔒',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/RATOM.svg'
  },
  { 
    code: 'STEVMOS', 
    name: 'Staked EVMOS', 
    symbol: 'stEVMOS', 
    flag: '🔒',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/STEVMOS.svg'
  },
  { 
    code: 'STOSMO', 
    name: 'Staked OSMO', 
    symbol: 'stOSMO', 
    flag: '🔒',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/STOSMO.svg'
  },
  { 
    code: 'ampLUNA', 
    name: 'Amplified LUNA', 
    symbol: 'ampLUNA', 
    flag: '🌙',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/ampLUNA.svg'
  },
  { 
    code: 'axlUSDC', 
    name: 'Axelar USDC', 
    symbol: '$', 
    flag: '🌉',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/axlUSDC.svg'
  },
  { 
    code: 'bNEO', 
    name: 'Bridged NEO', 
    symbol: 'bNEO', 
    flag: '🟢',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/bNEO.svg'
  },
  { 
    code: 'BLUR', 
    name: 'Blur', 
    symbol: 'BLUR', 
    flag: '🎨',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/BLUR.svg'
  },
  { 
    code: 'GMX', 
    name: 'GMX', 
    symbol: 'GMX', 
    flag: '⚔️',
    iconUrl: 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens/GMX.svg'
  }
]

export function getCurrencyByCode(code: string): Currency | undefined {
  return CURRENCIES.find(currency => currency.code === code)
}

export function formatCurrency(amount: number, currency: Currency): string {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD', // We'll use USD as base for formatting
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  })
  
  return formatter.format(amount).replace('$', currency.symbol)
}

export function formatTokenAmount(amount: number, decimals: number = 6): string {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: decimals,
  }).format(amount)
}
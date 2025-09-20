# Currency Swap App

A modern, responsive currency exchange application built with React, TypeScript, and Vite.

## Features

- 🚀 **Real-time Exchange Rates** - Get live currency exchange rates
- 💱 **Currency Swap** - Exchange between 20+ major currencies
- 📱 **Responsive Design** - Works perfectly on desktop and mobile
- ⚡ **Fast & Modern** - Built with Vite for lightning-fast development
- 🎨 **Beautiful UI** - Clean, modern interface with Tailwind CSS
- 🔒 **Type Safe** - Full TypeScript support with strict type checking
- 📝 **Form Validation** - Robust form validation with Zod and React Hook Form
- 🔄 **State Management** - Efficient data fetching with TanStack Query

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Styling**: Tailwind CSS
- **State Management**: TanStack Query (React Query)
- **Form Handling**: React Hook Form + Zod validation
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
```

2. Start the development server:
```bash
npm run dev
# or
yarn dev
```

3. Open [http://localhost:5173](http://localhost:5173) in your browser

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/
│   ├── forms/
│   │   └── CurrencySwapForm.tsx    # Main currency swap form
│   └── ui/
│       ├── Button.tsx              # Reusable button component
│       ├── Input.tsx               # Reusable input component
│       └── Select.tsx              # Reusable select component
├── constants/
│   └── currencies.ts               # Currency data and utilities
├── hooks/
│   └── useCurrencyData.ts          # React Query hooks for data fetching
├── services/
│   └── currencyService.ts          # API service for currency operations
├── types/
│   └── currency.ts                 # TypeScript type definitions
├── utils/
│   ├── cn.ts                      # Utility for conditional classes
│   └── validation.ts              # Zod validation schemas
├── App.tsx                        # Main app component
├── main.tsx                       # App entry point
└── index.css                      # Global styles with Tailwind
```

## Features in Detail

### Currency Swap Form
- Select from/to currencies from 20+ major currencies
- Real-time exchange rate calculation
- Automatic amount conversion
- Swap currencies with a single click
- Form validation with helpful error messages

### Exchange Rate Integration
- Uses ExchangeRate-API for real-time rates
- Automatic rate refresh every 5 minutes
- Error handling for API failures
- Quote expiration (5 minutes)

### Modern UI/UX
- Clean, professional design
- Responsive layout for all screen sizes
- Smooth animations and transitions
- Accessible form controls
- Loading states and error handling

## API Integration

The app integrates with [ExchangeRate-API](https://exchangerate-api.com/) for real-time currency exchange rates. The service includes:

- Real-time exchange rate fetching
- Quote generation with fees
- Mock swap execution
- Error handling and retry logic

## Development

### Code Quality
- ESLint for code linting
- TypeScript for type safety
- Prettier for code formatting
- Strict TypeScript configuration

### Performance
- Vite for fast builds and HMR
- React Query for efficient data fetching
- Optimized bundle size
- Lazy loading where appropriate

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

MIT License - see LICENSE file for details
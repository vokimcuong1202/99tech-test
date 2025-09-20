# Currency Swap App - Architecture Diagram

## System Overview

```
┌─────────────────────────────────────────────────────────────────────────────────┐
│                              CURRENCY SWAP APP                                │
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                           PRESENTATION LAYER                           │   │
│  │                                                                         │   │
│  │  ┌─────────────────────────────────────────────────────────────────┐   │   │
│  │  │                    CurrencySwapForm.tsx                         │   │   │
│  │  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐             │   │   │
│  │  │  │TokenSelect  │  │   Input     │  │   Button    │             │   │   │
│  │  │  │(From/To)    │  │  (Amount)   │  │ (Actions)   │             │   │   │
│  │  │  └─────────────┘  └─────────────┘  └─────────────┘             │   │   │
│  │  │                                                                 │   │   │
│  │  │  ┌─────────────────────────────────────────────────────────┐   │   │   │
│  │  │  │                Quote Display                            │   │   │   │
│  │  │  │  • Exchange Rate  • Output Amount  • Fees              │   │   │   │
│  │  │  └─────────────────────────────────────────────────────────┘   │   │   │
│  │  └─────────────────────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                          STATE MANAGEMENT                              │   │
│  │                                                                         │   │
│  │  ┌─────────────────────┐              ┌─────────────────────────────┐   │   │
│  │  │   React Hook Form   │              │      TanStack Query         │   │   │
│  │  │                     │              │                             │   │   │
│  │  │  • Form State       │              │  • Token Prices Cache       │   │   │
│  │  │  • Validation       │              │  • Exchange Rates Cache     │   │   │
│  │  │  • Error Handling   │              │  • Swap Quotes Cache        │   │   │
│  │  │  • Field Watching   │              │  • Mutation Management      │   │   │
│  │  └─────────────────────┘              └─────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
│                                                                                 │
│  ┌─────────────────────────────────────────────────────────────────────────┐   │
│  │                            SERVICE LAYER                              │   │
│  │                                                                         │   │
│  │  ┌─────────────────────────────────────────────────────────────────┐   │   │
│  │  │                    CurrencyService                              │   │   │
│  │  │                                                                 │   │   │
│  │  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌─────────┐ │   │   │
│  │  │  │getTokenPrices│  │getExchange  │  │getSwapQuote │  │execute  │ │   │   │
│  │  │  │()           │  │Rates()      │  │()           │  │Swap()   │ │   │   │
│  │  │  └─────────────┘  └─────────────┘  └─────────────┘  └─────────┘ │   │   │
│  │  │                                                                 │   │   │
│  │  │  • Price Caching    • Rate Calculation  • Quote Generation     │   │   │
│  │  │  • Error Handling   • Data Processing   • Transaction Simulation│   │   │
│  │  └─────────────────────────────────────────────────────────────────┘   │   │
│  └─────────────────────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────────┘
                                        │
                                        ▼
┌─────────────────────────────────────────────────────────────────────────────────┐
│                              EXTERNAL SERVICES                                │
│                                                                                 │
│  ┌─────────────────────────────────┐    ┌─────────────────────────────────┐   │
│  │      Switcheo Price API         │    │    Token Icons Repository      │   │
│  │                                 │    │                                 │   │
│  │  • Real-time token prices       │    │  • SVG token icons             │   │
│  │  • Historical price data        │    │  • Consistent branding         │   │
│  │  • Currency metadata            │    │  • High-quality graphics       │   │
│  │  • JSON API format              │    │  • Multiple formats             │   │
│  └─────────────────────────────────┘    └─────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────────────────────┘
```

## Data Flow Diagram

```
User Input
    │
    ▼
┌─────────────────┐
│  Form Validation │ ◄─── Zod Schema
│  (React Hook Form)│
└─────────────────┘
    │
    ▼
┌─────────────────┐
│  State Update    │
│  (Form State)    │
└─────────────────┘
    │
    ▼
┌─────────────────┐
│  Query Trigger   │ ◄─── TanStack Query
│  (useSwapQuote)  │
└─────────────────┘
    │
    ▼
┌─────────────────┐
│  API Call        │
│  (CurrencyService)│
└─────────────────┘
    │
    ▼
┌─────────────────┐
│  External API    │
│  (Switcheo)      │
└─────────────────┘
    │
    ▼
┌─────────────────┐
│  Data Processing │
│  (Rate Calculation)│
└─────────────────┘
    │
    ▼
┌─────────────────┐
│  Cache Update    │
│  (TanStack Query)│
└─────────────────┘
    │
    ▼
┌─────────────────┐
│  UI Update       │
│  (Quote Display) │
└─────────────────┘
```

## Component Hierarchy

```
App
└── CurrencySwapForm
    ├── TokenSelect (From Currency)
    ├── Input (Amount)
    ├── Button (Swap Currencies)
    ├── TokenSelect (To Currency)
    ├── Quote Display (Conditional)
    │   ├── Exchange Rate
    │   ├── Output Amount
    │   └── Fees
    ├── Button (Get Quote)
    └── Button (Execute Swap)
```

## Technology Stack

```
Frontend Framework
├── React 19 (UI Library)
├── TypeScript (Type Safety)
└── Vite (Build Tool)

Styling & UI
├── Tailwind CSS (Styling)
├── Lucide React (Icons)
└── Custom Components (Reusable)

State Management
├── React Hook Form (Form State)
├── TanStack Query (Server State)
└── React State (Local State)

Validation & Types
├── Zod (Schema Validation)
├── TypeScript (Type Definitions)
└── Custom Hooks (Business Logic)

HTTP & APIs
├── Axios (HTTP Client)
├── Switcheo API (Price Data)
└── Mock Services (Simulation)
```

## User Journey

```
1. App Load
   ├── Fetch Token Prices
   ├── Display Currency Selectors
   └── Show Loading State

2. Currency Selection
   ├── User Selects From Currency
   ├── User Selects To Currency
   └── Enable Amount Input

3. Amount Input
   ├── User Enters Amount
   ├── Real-time Validation
   └── Enable Quote Button

4. Get Quote
   ├── Calculate Exchange Rate
   ├── Display Quote Details
   └── Show Execute Button

5. Execute Swap
   ├── Simulate Transaction
   ├── Show Loading State
   └── Display Result

6. Completion
   ├── Show Success Message
   ├── Reset Form
   └── Update Cache
```

## Error Handling Flow

```
Error Occurrence
    │
    ▼
┌─────────────────┐
│  Error Boundary  │
│  (Component)     │
└─────────────────┘
    │
    ▼
┌─────────────────┐
│  Error State     │
│  (UI Update)     │
└─────────────────┘
    │
    ▼
┌─────────────────┐
│  User Feedback   │
│  (Error Message) │
└─────────────────┘
    │
    ▼
┌─────────────────┐
│  Retry Option    │
│  (User Action)   │
└─────────────────┘
```

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { CurrencySwapForm } from '@/components/forms/CurrencySwapForm'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <div className='min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100'>
        <div className='container mx-auto px-4 py-8'>
          <CurrencySwapForm />
        </div>
      </div>
    </QueryClientProvider>
  )
}

export default App
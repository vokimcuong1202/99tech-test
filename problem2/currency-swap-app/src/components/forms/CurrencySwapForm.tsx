import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowUpDown, RefreshCw, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { TokenSelect } from '@/components/ui/TokenSelect'
import { currencySwapSchema, type CurrencySwapFormData } from '@/utils/validation'
import { CURRENCIES, formatTokenAmount } from '@/constants/currencies'
import { useTokenPrices, useSwapQuote, useExecuteSwap } from '@/hooks/useCurrencyData'

export const CurrencySwapForm: React.FC = () => {
  const [isSwapped, setIsSwapped] = useState(false)
  const [showQuote, setShowQuote] = useState(false)
  const [swapSuccess, setSwapSuccess] = useState(false)
  const [transactionId, setTransactionId] = useState<string | null>(null)

  const { data: tokenPrices, isLoading: pricesLoading } = useTokenPrices()
  const executeSwapMutation = useExecuteSwap()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    trigger,
    formState: { errors, isValid },
    reset
  } = useForm<CurrencySwapFormData>({
    resolver: zodResolver(currencySwapSchema),
    mode: 'onChange'
  })

  const fromCurrency = watch('fromCurrency')
  const toCurrency = watch('toCurrency')
  const fromAmount = watch('fromAmount')

  const {
    data: quote,
    isLoading: quoteLoading,
    error: quoteError
  } = useSwapQuote(
    fromCurrency,
    toCurrency,
    fromAmount || 0,
    isValid && !!fromCurrency && !!toCurrency && !!fromAmount && fromAmount > 0
  )

  const handleSwapCurrencies = async () => {
    const currentFrom = fromCurrency
    const currentTo = toCurrency

    setValue('fromCurrency', currentTo)
    setValue('toCurrency', currentFrom)
    await trigger(['fromCurrency', 'toCurrency'])
    setIsSwapped(!isSwapped)
    setShowQuote(false)
  }

  const onSubmit = async () => {
    if (!quote) return

    try {
      const result = await executeSwapMutation.mutateAsync()
      if (result.success) {
        setSwapSuccess(true)
        setTransactionId(result.transactionId || null)
        setShowQuote(false)
        reset()
      }
    } catch (error) {
      console.error('Swap failed:', error)
    }
  }

  const handleGetQuote = () => {
    if (isValid && fromCurrency && toCurrency && fromAmount) {
      setShowQuote(true)
    }
  }

  const availableCurrencies = CURRENCIES.filter(currency =>
    tokenPrices?.some(p => p.currency === currency.code)
  )

  return (
    <div className='max-w-md mx-auto bg-white rounded-2xl shadow-strong p-8'>
      <div className='text-center mb-8'>
        <h1 className='text-3xl font-bold text-gray-900 mb-2'>Token Swap</h1>
        <p className='text-gray-600'>Exchange tokens instantly with real-time rates</p>
      </div>

      {swapSuccess && (
        <div className='mb-6 p-4 bg-success-50 border border-success-200 rounded-lg'>
          <div className='flex items-center'>
            <CheckCircle className='w-5 h-5 text-success-600 mr-3' />
            <div>
              <h3 className='text-sm font-medium text-success-800'>Swap Successful!</h3>
              {transactionId && (
                <p className='text-xs text-success-600 mt-1'>
                  Transaction ID: {transactionId}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className='space-y-6'>
        {/* From Currency */}
        <div>
          <TokenSelect
            label='From'
            options={availableCurrencies}
            value={fromCurrency || ''}
            onChange={async (value) => {
              setValue('fromCurrency', value)
              if (toCurrency) {
                await trigger(['fromCurrency', 'toCurrency'])
              }
            }}
            error={errors.fromCurrency?.message}
            placeholder='Select token to swap from'
          />
        </div>

        {/* Amount Input */}
        <div>
          <Input
            label='Amount'
            type='number'
            step='0.000001'
            placeholder='0.00'
            {...register('fromAmount', { valueAsNumber: true })}
            error={errors.fromAmount?.message}
            helperText='Enter the amount you want to swap'
          />
        </div>

        {/* Swap Button */}
        <div className='flex justify-center'>
          <button
            type='button'
            onClick={handleSwapCurrencies}
            className='p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors duration-200'
            disabled={!fromCurrency || !toCurrency}
          >
            <ArrowUpDown className='w-5 h-5 text-gray-600' />
          </button>
        </div>

        {/* To Currency */}
        <div>
          <TokenSelect
            label='To'
            options={availableCurrencies}
            value={toCurrency || ''}
            onChange={async (value) => {
              setValue('toCurrency', value)
              if (fromCurrency) {
                await trigger(['fromCurrency', 'toCurrency'])
              }
            }}
            error={errors.toCurrency?.message}
            placeholder='Select token to swap to'
          />
        </div>

        {/* Quote Display */}
        {showQuote && quote && (
          <div className='bg-gray-50 rounded-lg p-4 space-y-3'>
            <h3 className='font-medium text-gray-900'>Swap Quote</h3>
            <div className='space-y-2 text-sm'>
              <div className='flex justify-between'>
                <span className='text-gray-600'>Rate:</span>
                <span className='font-medium'>
                  1 {fromCurrency} = {formatTokenAmount(quote.exchangeRate)} {toCurrency}
                </span>
              </div>
              <div className='flex justify-between'>
                <span className='text-gray-600'>You receive:</span>
                <span className='font-medium'>
                  {formatTokenAmount(quote.outputAmount)} {toCurrency}
                </span>
              </div>
              <div className='flex justify-between'>
                <span className='text-gray-600'>Fee:</span>
                <span className='font-medium'>
                  {formatTokenAmount(quote.fee)} {toCurrency}
                </span>
              </div>
              <div className='border-t pt-2'>
                <div className='flex justify-between font-medium'>
                  <span>Total:</span>
                  <span>{formatTokenAmount(quote.outputAmount)} {toCurrency}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Error Display */}
        {quoteError && (
          <div className='p-4 bg-error-50 border border-error-200 rounded-lg'>
            <div className='flex items-center'>
              <AlertCircle className='w-5 h-5 text-error-600 mr-3' />
              <p className='text-sm text-error-800'>
                Failed to get quote. Please try again.
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className='space-y-3'>
          {!showQuote ? (
            <Button
              type='button'
              onClick={handleGetQuote}
              disabled={!isValid || quoteLoading || pricesLoading}
              className='w-full'
              loading={quoteLoading || pricesLoading}
            >
              {quoteLoading || pricesLoading ? (
                  'Getting Quote...'
              ) : (
                'Get Quote'
              )}
            </Button>
          ) : (
            <div className='space-y-2'>
              <Button
                type='submit'
                disabled={executeSwapMutation.isPending}
                className='w-full'
                loading={executeSwapMutation.isPending}
              >
                {executeSwapMutation.isPending ? (
                    'Executing Swap...'
                ) : (
                  'Execute Swap'
                )}
              </Button>
              <Button
                type='button'
                variant='outline'
                onClick={() => setShowQuote(false)}
                className='w-full'
              >
                Cancel
              </Button>
            </div>
          )}
        </div>
      </form>

      {/* Loading State */}
      {pricesLoading && (
        <div className='mt-6 text-center'>
          <div className='flex items-center justify-center space-x-2 text-gray-600'>
            <RefreshCw className='w-4 h-4 animate-spin' />
            <span className='text-sm'>Loading token prices...</span>
          </div>
        </div>
      )}
    </div>
  )
}
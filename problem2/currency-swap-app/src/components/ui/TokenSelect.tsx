import React, { useState, useRef, useEffect } from 'react'
import { cn } from '@/utils/cn'
import type { Currency } from '@/types/currency'

interface TokenSelectProps {
  label?: string
  error?: string
  helperText?: string
  options: Currency[]
  value: string
  onChange: (value: string) => void
  placeholder?: string
  disabled?: boolean
  className?: string
}

export const TokenSelect: React.FC<TokenSelectProps> = ({
  label,
  error,
  helperText,
  options,
  value,
  onChange,
  placeholder = 'Select a token',
  disabled = false,
  className,
}) => {
  console.log('error', error)
  const [isOpen, setIsOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const dropdownRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const selectedOption = options.find(option => option.code === value)

  const filteredOptions = options.filter(option =>
    option.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    option.code.toLowerCase().includes(searchTerm.toLowerCase())
  )

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false)
        setSearchTerm('')
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (isOpen && searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }, [isOpen])

  const handleSelect = (option: Currency) => {
    onChange(option.code)
    setIsOpen(false)
    setSearchTerm('')
  }

  return (
    <div className='w-full'>
      {label && (
        <label className='block text-sm font-medium text-gray-700 mb-2'>
          {label}
        </label>
      )}
      
      <div className='relative' ref={dropdownRef}>
        <button
          type='button'
          onClick={() => !disabled && setIsOpen(!isOpen)}
          disabled={disabled}
          className={cn(
            'w-full flex items-center justify-between px-4 py-3 bg-white border border-gray-300 rounded-lg shadow-sm text-left focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500',
            error && 'border-error-500 focus:ring-error-500 focus:border-error-500',
            disabled && 'bg-gray-50 cursor-not-allowed',
            className
          )}
        >
          <div className='flex items-center space-x-3'>
            {selectedOption ? (
              <>
                {selectedOption.iconUrl && (
                  <img
                    src={selectedOption.iconUrl}
                    alt={selectedOption.name}
                    className='w-6 h-6 rounded-full'
                    onError={(e) => {
                      // Fallback to flag emoji if image fails to load
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                )}
                {!selectedOption.iconUrl && (
                  <span className='text-lg'>{selectedOption.flag}</span>
                )}
                <div>
                  <div className='font-medium text-gray-900'>{selectedOption.code}</div>
                  <div className='text-sm text-gray-500'>{selectedOption.name}</div>
                </div>
              </>
            ) : (
              <span className='text-gray-500'>{placeholder}</span>
            )}
          </div>
          <svg
            className={cn(
              'w-5 h-5 text-gray-400 transition-transform duration-200',
              isOpen && 'rotate-180'
            )}
            fill='none'
            stroke='currentColor'
            viewBox='0 0 24 24'
          >
            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M19 9l-7 7-7-7' />
          </svg>
        </button>

        {isOpen && (
          <div className='absolute z-50 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-hidden'>
            <div className='p-3 border-b border-gray-200'>
              <input
                ref={searchInputRef}
                type='text'
                placeholder='Search tokens...'
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className='w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500'
              />
            </div>
            <div className='max-h-48 overflow-y-auto'>
              {filteredOptions.length > 0 ? (
                filteredOptions.map((option) => (
                  <button
                    key={option.code}
                    type='button'
                    onClick={() => handleSelect(option)}
                    className={cn(
                      'w-full flex items-center space-x-3 px-4 py-3 text-left hover:bg-gray-50 focus:bg-gray-50 focus:outline-none',
                      value === option.code && 'bg-primary-50'
                    )}
                  >
                    {option.iconUrl && (
                      <img
                        src={option.iconUrl}
                        alt={option.name}
                        className='w-6 h-6 rounded-full'
                        onError={(e) => {
                          e.currentTarget.style.display = 'none'
                        }}
                      />
                    )}
                    {!option.iconUrl && (
                      <span className='text-lg'>{option.flag}</span>
                    )}
                    <div>
                      <div className='font-medium text-gray-900'>{option.code}</div>
                      <div className='text-sm text-gray-500'>{option.name}</div>
                    </div>
                  </button>
                ))
              ) : (
                <div className='px-4 py-3 text-sm text-gray-500 text-center'>
                  No tokens found
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      
      {error && (
        <p className='mt-1 text-sm text-red-600'>{error}</p>
      )}
      
      {helperText && !error && (
        <p className='mt-1 text-sm text-gray-500'>{helperText}</p>
      )}
    </div>
  )
}

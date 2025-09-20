import React from 'react'
import { cn } from '@/utils/cn'

interface SelectOption {
  value: string
  label: string
  icon?: React.ReactNode
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  helperText?: string
  options: SelectOption[]
  placeholder?: string
}

export const Select: React.FC<SelectProps> = ({
  label,
  error,
  helperText,
  options,
  placeholder = 'Select an option',
  className,
  id,
  ...props
}) => {
  const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`

  return (
    <div className='w-full'>
      {label && (
        <label
          htmlFor={selectId}
          className='block text-sm font-medium text-gray-700 mb-2'
        >
          {label}
        </label>
      )}
      
      <select
        id={selectId}
        className={cn(
          'input appearance-none bg-white',
          error && 'input-error',
          className
        )}
        {...props}
      >
        <option value='' disabled>
          {placeholder}
        </option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.icon && <span className='mr-2'>{option.icon}</span>}
            {option.label}
          </option>
        ))}
      </select>
      
      {error && (
        <p className='mt-1 text-sm text-error-600'>{error}</p>
      )}
      
      {helperText && !error && (
        <p className='mt-1 text-sm text-gray-500'>{helperText}</p>
      )}
    </div>
  )
}

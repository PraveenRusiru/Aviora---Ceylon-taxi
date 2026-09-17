import { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';

const Select = forwardRef(
  (
    {
      label,
      error,
      hint,
      options = [],
      placeholder = 'Select an option',
      className = '',
      selectClassName = '',
      id,
      required = false,
      ...props
    },
    ref
  ) => {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, '-');

    return (
      <div className={`w-full ${className}`}>
        {label && (
          <motion.label
            htmlFor={selectId}
            className="block text-sm font-medium text-brand-700 mb-1.5"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {label} {required && <span className="text-brand-400" aria-hidden="true">*</span>}
          </motion.label>
        )}
        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: 0.05 }}
        >
          <select
            ref={ref}
            id={selectId}
            required={required}
            className={`
              w-full px-4 py-3 pr-10 bg-white border rounded-lg text-brand-900
              focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent
              transition-all duration-200 min-h-12 appearance-none
              ${error ? 'border-red-300 focus:ring-red-500' : 'border-brand-200 hover:border-brand-300'}
              ${selectClassName}
            `}
            aria-invalid={error ? 'true' : 'false'}
            aria-describedby={error ? `${selectId}-error` : hint ? `${selectId}-hint` : undefined}
            {...props}
          >
            <option value="" disabled>
              {placeholder}
            </option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <ChevronDown className="h-5 w-5 text-slate-400" aria-hidden="true" />
          </div>
        </motion.div>
        {error && (
          <motion.p
            id={`${selectId}-error`}
            className="mt-1.5 text-sm text-red-500 flex items-center gap-1"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.15 }}
            role="alert"
          >
            <svg className="h-4 w-4 shrink-0" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
            {error}
          </motion.p>
        )}
        {hint && !error && (
          <p id={`${selectId}-hint`} className="mt-1.5 text-sm text-slate-500">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;
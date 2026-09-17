import { forwardRef } from 'react';
import { motion } from 'framer-motion';

const Input = forwardRef(
  (
    {
      label,
      error,
      hint,
      className = '',
      inputClassName = '',
      id,
      required = false,
      type = 'text',
      autocomplete,
      rows = 3,
      ...props
    },
    ref
  ) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, '-');
    const isTextarea = type === 'textarea';

    return (
      <div className={`w-full ${className}`}>
        {label && (
          <motion.label
            htmlFor={inputId}
            className="block text-sm font-medium text-brand-700 mb-1.5"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {label} {required && <span className="text-brand-400" aria-hidden="true">*</span>}
          </motion.label>
        )}
        <motion.div
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, delay: 0.05 }}
        >
          {isTextarea ? (
            <textarea
              ref={ref}
              id={inputId}
              required={required}
              autoComplete={autocomplete}
              rows={rows}
              className={`
                w-full px-4 py-3 bg-white border rounded-lg text-brand-900 placeholder-slate-400
                focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent
                transition-all duration-200 min-h-12 resize-y
                ${error ? 'border-red-300 focus:ring-red-500' : 'border-brand-200 hover:border-brand-300'}
                ${inputClassName}
              `}
              aria-invalid={error ? 'true' : 'false'}
              aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
              {...props}
            />
          ) : (
            <input
              ref={ref}
              id={inputId}
              type={type}
              required={required}
              autoComplete={autocomplete}
              className={`
                w-full px-4 py-3 bg-white border rounded-lg text-brand-900 placeholder-slate-400
                focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent
                transition-all duration-200 min-h-12
                ${error ? 'border-red-300 focus:ring-red-500' : 'border-brand-200 hover:border-brand-300'}
                ${inputClassName}
              `}
              aria-invalid={error ? 'true' : 'false'}
              aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
              {...props}
            />
          )}
        </motion.div>
        {error && (
          <motion.p
            id={`${inputId}-error`}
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
          <p id={`${inputId}-hint`} className="mt-1.5 text-sm text-slate-500">
            {hint}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
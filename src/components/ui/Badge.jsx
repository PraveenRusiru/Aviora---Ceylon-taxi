import { motion } from 'framer-motion';

const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  dot = false,
  dotColor,
  ...props
}) => {
  const variantStyles = {
    default: 'bg-brand-100 text-brand-700',
    primary: 'bg-brand-400 text-brand-950',
    secondary: 'bg-brand-100 text-brand-700',
    success: 'bg-brand-100 text-brand-800',
    warning: 'bg-gold-100 text-gold-800',
    danger: 'bg-red-100 text-red-800',
    info: 'bg-brand-100 text-brand-800',
    whatsapp: 'bg-emerald-100 text-emerald-800',
    outline: 'border border-brand-300 text-brand-700 bg-transparent',
    gold: 'bg-gold-100 text-gold-800',
  };

  const sizeStyles = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base',
  };

  const dotStyles = {
    default: 'bg-brand-400',
    primary: 'bg-brand-400',
    success: 'bg-brand-500',
    warning: 'bg-gold-400',
    danger: 'bg-red-500',
    info: 'bg-brand-500',
    whatsapp: 'bg-emerald-500',
    gold: 'bg-gold-400',
  };

  return (
    <motion.span
      className={`
        inline-flex items-center gap-1.5 font-medium rounded-full
        ${variantStyles[variant]} ${sizeStyles[size]} ${className}
      `}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', damping: 20, stiffness: 300 }}
      {...props}
    >
      {dot && (
        <span
          className={`h-1.5 w-1.5 rounded-full ${dotStyles[variant]}`}
          aria-hidden="true"
        />
      )}
      {children}
    </motion.span>
  );
};

export default Badge;
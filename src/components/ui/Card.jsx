import { motion } from 'framer-motion';

const Card = ({
  children,
  className = '',
  hover = true,
  padding = 'p-6',
  as: Component = 'article',
  ...props
}) => {
  return (
    <motion.div
      className={`
        bg-white rounded-xl border border-brand-100 overflow-hidden
        ${hover ? 'transition-all duration-300 hover:shadow-lg hover:border-brand-200' : ''}
        ${className}
      `}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={hover ? { y: -4, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)' } : undefined}
      transition={{ duration: 0.3 }}
      as={Component}
      {...props}
    >
      <div className={padding}>{children}</div>
    </motion.div>
  );
};

const CardHeader = ({ children, className = '', ...props }) => (
  <div className={className} {...props}>{children}</div>
);

const CardTitle = ({ children, className = '', ...props }) => (
  <h3 className={`text-lg font-semibold text-brand-900 ${className}`} {...props}>
    {children}
  </h3>
);

const CardDescription = ({ children, className = '', ...props }) => (
  <p className={`mt-1 text-sm text-slate-600 ${className}`} {...props}>
    {children}
  </p>
);

const CardContent = ({ children, className = '', ...props }) => (
  <div className={className} {...props}>{children}</div>
);

const CardFooter = ({ children, className = '', ...props }) => (
  <div className={`pt-4 border-t border-brand-100 ${className}`} {...props}>
    {children}
  </div>
);

const CardImage = ({
  src,
  alt,
  className = '',
  fill = false,
  ...props
}) => (
  <div className={`relative overflow-hidden ${fill ? 'h-48' : 'aspect-video'} ${className}`}>
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
      loading="lazy"
      {...props}
    />
  </div>
);

Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Description = CardDescription;
Card.Content = CardContent;
Card.Footer = CardFooter;
Card.Image = CardImage;

export default Card;
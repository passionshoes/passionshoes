import { motion } from 'framer-motion';

export default function AnimatedButton({ children, onClick, className }) {
  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: '0px 8px 15px rgba(0,0,0,0.3)' }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`transition-all ${className}`}
    >
      {children}
    </motion.button>
  );
}

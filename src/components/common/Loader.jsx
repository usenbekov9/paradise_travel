import { motion } from 'framer-motion';
import { FiLoader } from 'react-icons/fi';

export default function Loader({ size = 'md', text = 'Loading...', fullScreen = false }) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
  };

  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 ${
        fullScreen ? 'min-h-[60vh]' : 'py-12'
      }`}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      >
        <FiLoader className={`${sizeClasses[size]} text-primary`} />
      </motion.div>
      {text && <p className="text-slate-500 font-medium">{text}</p>}
    </div>
  );
}

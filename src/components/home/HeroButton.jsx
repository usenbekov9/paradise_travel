import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

export default function HeroButton({ to = '/tours', children = 'Explore Tours', variant = 'primary' }) {
  const classes = variant === 'primary' ? 'btn-primary' : 'btn-secondary';

  return (
    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
      <Link to={to} className={`${classes} group`}>
        {children}
        <FiArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  );
}

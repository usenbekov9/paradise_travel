import { motion } from 'framer-motion';
import { FiShield, FiStar, FiHeart, FiSun } from 'react-icons/fi';

const iconMap = {
  shield: FiShield,
  star: FiStar,
  heart: FiHeart,
  leaf: FiSun,
};

export default function FeatureCard({ icon, title, description, index = 0 }) {
  const Icon = iconMap[icon] || FiStar;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ y: -5 }}
      className="glass rounded-2xl p-6 hover:shadow-card-hover transition-shadow duration-300"
    >
      <div className="w-14 h-14 rounded-xl bg-gradient-primary flex items-center justify-center mb-4 shadow-lg shadow-primary/25">
        <Icon className="w-7 h-7 text-white" />
      </div>
      <h3 className="font-semibold text-xl text-text mb-2">{title}</h3>
      <p className="text-slate-600 leading-relaxed">{description}</p>
    </motion.div>
  );
}

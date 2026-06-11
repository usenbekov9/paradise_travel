import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';
import { useTranslation } from 'react-i18next';
import SectionTitle from '../common/SectionTitle';

const avatarUrls = [
  'https://i.pravatar.cc/150?img=5',
  'https://i.pravatar.cc/150?img=12',
  'https://i.pravatar.cc/150?img=32',
  'https://i.pravatar.cc/150?img=47',
];

export default function TestimonialSection() {
  const { t } = useTranslation();
  const testimonials = t('testimonials.items', { returnObjects: true });

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <SectionTitle
          subtitle={t('testimonials.subtitle')}
          title={t('testimonials.title')}
          description={t('testimonials.description')}
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Array.isArray(testimonials) &&
            testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass rounded-2xl p-6 hover:shadow-card-hover transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <FiStar key={i} className="w-5 h-5 text-accent fill-accent" />
                  ))}
                </div>
                <p className="text-slate-600 leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <img
                    src={avatarUrls[index % avatarUrls.length]}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-primary/20"
                  />
                  <div>
                    <div className="font-semibold text-text">{testimonial.name}</div>
                    <div className="text-sm text-slate-500">{testimonial.country}</div>
                  </div>
                </div>
              </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}

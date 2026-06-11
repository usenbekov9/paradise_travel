import { useTranslation } from 'react-i18next';
import SectionTitle from '../common/SectionTitle';
import FeatureCard from './FeatureCard';

const featureIcons = ['shield', 'star', 'heart', 'leaf'];

export default function FeatureSection() {
  const { t } = useTranslation();
  const features = t('features.items', { returnObjects: true });

  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <SectionTitle
          subtitle={t('features.subtitle')}
          title={t('features.title')}
          description={t('features.description')}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.isArray(features) &&
            features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                icon={featureIcons[index]}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            ))}
        </div>
      </div>
    </section>
  );
}

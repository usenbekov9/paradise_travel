import { useTranslation } from 'react-i18next';
import SectionTitle from './SectionTitle';
import FAQItem from './FAQItem';

export default function FAQ() {
  const { t } = useTranslation();
  const faqItems = t('faq.items', { returnObjects: true });

  return (
    <section className="section-padding bg-white">
      <div className="container-custom">
        <SectionTitle
          subtitle={t('faq.subtitle')}
          title={t('faq.title')}
          description={t('faq.description')}
        />
        <div className="max-w-3xl mx-auto space-y-3">
          {Array.isArray(faqItems) &&
            faqItems.map((item, index) => (
              <FAQItem key={index} question={item.question} answer={item.answer} />
            ))}
        </div>
      </div>
    </section>
  );
}

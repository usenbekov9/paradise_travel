import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiSend, FiCheck } from 'react-icons/fi';
import { validateContactForm } from '../../utils/validators';
import { submitContactForm } from '../../services/tourApi';

export default function ContactForm() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(formData, t);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      await submitContactForm(formData);
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', message: '' });
    } catch {
      setErrors({ form: t('errors.contactFailed') });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-12 glass rounded-2xl">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FiCheck className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="font-semibold text-2xl text-text mb-2">
          {t('forms.contact.successTitle')}
        </h3>
        <p className="text-slate-600 mb-6">{t('forms.contact.successText')}</p>
        <button onClick={() => setSubmitted(false)} className="btn-secondary">
          {t('forms.contact.sendAnother')}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="glass rounded-2xl p-6 md:p-8 space-y-5">
      <h2 className="font-semibold text-2xl text-text">{t('forms.contact.title')}</h2>

      {errors.form && (
        <div className="p-3 bg-red-50 text-red-600 rounded-xl text-sm">{errors.form}</div>
      )}

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-text mb-1">
          {t('forms.contact.name')} *
        </label>
        <input
          id="name"
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`input-field ${errors.name ? 'border-red-400' : ''}`}
          placeholder={t('forms.contact.namePlaceholder')}
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-text mb-1">
          {t('forms.contact.email')} *
        </label>
        <input
          id="email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`input-field ${errors.email ? 'border-red-400' : ''}`}
          placeholder={t('forms.contact.emailPlaceholder')}
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-text mb-1">
          {t('forms.contact.phone')} *
        </label>
        <input
          id="phone"
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className={`input-field ${errors.phone ? 'border-red-400' : ''}`}
          placeholder={t('forms.contact.phonePlaceholder')}
        />
        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-text mb-1">
          {t('forms.contact.message')} *
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={5}
          className={`input-field resize-none ${errors.message ? 'border-red-400' : ''}`}
          placeholder={t('forms.contact.messagePlaceholder')}
        />
        {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
      </div>

      <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-70">
        {loading ? (
          t('forms.contact.sending')
        ) : (
          <>
            {t('forms.contact.submit')}
            <FiSend className="w-5 h-5" />
          </>
        )}
      </button>
    </form>
  );
}

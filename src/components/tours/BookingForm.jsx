import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiCalendar, FiUsers, FiCheck } from 'react-icons/fi';
import { validateBookingForm } from '../../utils/validators';
import { submitBookingForm } from '../../services/tourApi';

export default function BookingForm({ tourTitle, tourPrice, onSuccess }) {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    guests: 1,
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value, 10) || 1 : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(formData, t);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);
    try {
      const result = await submitBookingForm({
        ...formData,
        tourTitle,
        tourPrice,
        total: tourPrice * formData.guests,
      });
      setSubmitted(true);
      if (onSuccess) onSuccess(result);
    } catch {
      setErrors({ form: t('errors.bookingFailed') });
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <FiCheck className="w-8 h-8 text-green-600" />
        </div>
        <h3 className="font-semibold text-xl text-text mb-2">
          {t('forms.booking.successTitle')}
        </h3>
        <p className="text-slate-600">{t('forms.booking.successText')}</p>
        <p className="text-primary font-bold text-2xl mt-4">
          {t('common.total')}: ${tourPrice * formData.guests}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {errors.form && (
        <div className="p-3 bg-red-50 text-red-600 rounded-xl text-sm">{errors.form}</div>
      )}

      <div>
        <label className="block text-sm font-medium text-text mb-1">
          {t('forms.booking.name')} *
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className={`input-field ${errors.name ? 'border-red-400' : ''}`}
          placeholder={t('forms.booking.namePlaceholder')}
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-text mb-1">
          {t('forms.booking.email')} *
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className={`input-field ${errors.email ? 'border-red-400' : ''}`}
          placeholder={t('forms.booking.emailPlaceholder')}
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-text mb-1">
          {t('forms.booking.phone')} *
        </label>
        <input
          type="tel"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          className={`input-field ${errors.phone ? 'border-red-400' : ''}`}
          placeholder={t('forms.booking.phonePlaceholder')}
        />
        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-text mb-1">
            <FiCalendar className="inline w-4 h-4 mr-1" />
            {t('forms.booking.date')} *
          </label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className={`input-field ${errors.date ? 'border-red-400' : ''}`}
          />
          {errors.date && <p className="text-red-500 text-sm mt-1">{errors.date}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-text mb-1">
            <FiUsers className="inline w-4 h-4 mr-1" />
            {t('forms.booking.guests')} *
          </label>
          <input
            type="number"
            name="guests"
            min="1"
            max="20"
            value={formData.guests}
            onChange={handleChange}
            className={`input-field ${errors.guests ? 'border-red-400' : ''}`}
          />
          {errors.guests && <p className="text-red-500 text-sm mt-1">{errors.guests}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-text mb-1">
          {t('forms.booking.specialRequests')}
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          rows={3}
          className="input-field resize-none"
          placeholder={t('forms.booking.requestsPlaceholder')}
        />
      </div>

      <div className="flex items-center justify-between p-4 bg-primary/5 rounded-xl">
        <span className="text-slate-600">{t('common.estimatedTotal')}</span>
        <span className="text-2xl font-bold text-primary">${tourPrice * formData.guests}</span>
      </div>

      <button type="submit" disabled={loading} className="btn-primary w-full disabled:opacity-70">
        {loading ? t('forms.booking.processing') : t('forms.booking.submit')}
      </button>
    </form>
  );
}

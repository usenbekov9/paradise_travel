export function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email.trim());
}

export function validatePhone(phone) {
  const cleaned = phone.replace(/[\s\-()]/g, '');
  return /^\+?[\d]{7,15}$/.test(cleaned);
}

export function validateContactForm(data, t) {
  const errors = {};

  if (!data.name.trim()) {
    errors.name = t('validation.nameRequired');
  } else if (data.name.trim().length < 2) {
    errors.name = t('validation.nameMinLength');
  }

  if (!data.email.trim()) {
    errors.email = t('validation.emailRequired');
  } else if (!validateEmail(data.email)) {
    errors.email = t('validation.emailInvalid');
  }

  if (!data.phone.trim()) {
    errors.phone = t('validation.phoneRequired');
  } else if (!validatePhone(data.phone)) {
    errors.phone = t('validation.phoneInvalid');
  }

  if (!data.message.trim()) {
    errors.message = t('validation.messageRequired');
  } else if (data.message.trim().length < 10) {
    errors.message = t('validation.messageMinLength');
  }

  return errors;
}

export function validateBookingForm(data, t) {
  const errors = {};

  if (!data.name.trim()) {
    errors.name = t('validation.nameRequired');
  }

  if (!data.email.trim()) {
    errors.email = t('validation.emailRequired');
  } else if (!validateEmail(data.email)) {
    errors.email = t('validation.emailInvalid');
  }

  if (!data.phone.trim()) {
    errors.phone = t('validation.phoneRequired');
  } else if (!validatePhone(data.phone)) {
    errors.phone = t('validation.phoneInvalid');
  }

  if (!data.date) {
    errors.date = t('validation.dateRequired');
  } else {
    const selected = new Date(data.date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selected < today) {
      errors.date = t('validation.dateFuture');
    }
  }

  if (!data.guests || data.guests < 1) {
    errors.guests = t('validation.guestsRequired');
  }

  return errors;
}

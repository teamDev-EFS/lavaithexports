const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Required text with a minimum trimmed length. */
export const requiredText = (message: string, min = 1) => ({
  validate: (value?: string | boolean) => (typeof value === 'string' && value.trim().length >= min) || message,
});

export const emailRule = (message = 'Please enter a valid email address.') => ({
  validate: (value?: string | boolean) => (typeof value === 'string' && EMAIL.test(value.trim())) || message,
});

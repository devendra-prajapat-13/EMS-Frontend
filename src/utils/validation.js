export const digitsOnly = (value, maxLength) => {
  const digits = String(value || '').replace(/\D/g, '');
  return maxLength ? digits.slice(0, maxLength) : digits;
};

export const isValidEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim());

export const isValidUsername = (username) => /^[A-Za-z0-9_.-]{4,15}$/.test(String(username || '').trim());

export const isValidMobile = (mobile) => /^\d{10}$/.test(String(mobile || ''));

export const isPositiveNumber = (value) => Number(value) > 0;

export const hasMinLength = (value, length) => String(value || '').trim().length >= length;

export const isValidImageFile = (file, maxSizeMb = 2) => {
  if (!file) return false;

  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];
  const maxSize = maxSizeMb * 1024 * 1024;

  return allowedTypes.includes(file.type) && file.size <= maxSize;
};

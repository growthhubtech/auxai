import { ValidationResult } from '../types';

/**
 * Validates an email address.
 * Valid if it contains @, has a non-empty local part, and a domain with a TLD.
 */
export function validateEmail(email: string): { valid: boolean } {
  // Must have exactly one @, non-empty local part, domain with at least one dot and TLD
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return { valid: emailRegex.test(email) };
}

/**
 * Validates a phone number.
 * Valid if it contains only digits AND has at least 7 digits.
 */
export function validatePhone(phone: string): { valid: boolean } {
  const onlyDigits = /^\d+$/.test(phone);
  const longEnough = phone.length >= 7;
  return { valid: onlyDigits && longEnough };
}

/**
 * Validates a user profile object.
 * Checks all 6 required fields are present and non-empty,
 * validates email format, and validates phone format.
 */
export function validateProfile(profile: unknown): ValidationResult {
  const errors: Record<string, string> = {};

  if (typeof profile !== 'object' || profile === null) {
    return {
      valid: false,
      errors: {
        name: 'Name is required.',
        age: 'Age is required.',
        email: 'Email is required.',
        phone: 'Phone number is required.',
        sex: 'Sex is required.',
        currentCareer: 'Current career is required.',
      },
    };
  }

  const p = profile as Record<string, unknown>;

  // name
  if (!p.name || String(p.name).trim() === '') {
    errors.name = 'Name is required.';
  }

  // age
  if (p.age === undefined || p.age === null || String(p.age).trim() === '') {
    errors.age = 'Age is required.';
  }

  // email
  if (!p.email || String(p.email).trim() === '') {
    errors.email = 'Email is required.';
  } else if (!validateEmail(String(p.email)).valid) {
    errors.email = 'Email address is invalid.';
  }

  // phone
  if (!p.phone || String(p.phone).trim() === '') {
    errors.phone = 'Phone number is required.';
  } else if (!validatePhone(String(p.phone)).valid) {
    errors.phone = 'Phone number must contain only digits and have at least 7 digits.';
  }

  // sex
  if (!p.sex || String(p.sex).trim() === '') {
    errors.sex = 'Sex is required.';
  }

  // currentCareer
  if (!p.currentCareer || String(p.currentCareer).trim() === '') {
    errors.currentCareer = 'Current career is required.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

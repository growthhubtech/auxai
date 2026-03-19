import * as fc from 'fast-check';
import { validateEmail, validatePhone, validateProfile } from './validation';

// ─── Unit Tests ───────────────────────────────────────────────────────────────

describe('validateEmail', () => {
  it('accepts a standard email address', () => {
    expect(validateEmail('user@example.com').valid).toBe(true);
  });

  it('accepts email with subdomain', () => {
    expect(validateEmail('user@mail.example.co.uk').valid).toBe(true);
  });

  it('rejects email missing @', () => {
    expect(validateEmail('userexample.com').valid).toBe(false);
  });

  it('rejects email missing domain', () => {
    expect(validateEmail('user@').valid).toBe(false);
  });

  it('rejects email missing TLD', () => {
    expect(validateEmail('user@example').valid).toBe(false);
  });

  it('rejects empty string', () => {
    expect(validateEmail('').valid).toBe(false);
  });
});

describe('validatePhone', () => {
  it('accepts a 7-digit numeric phone', () => {
    expect(validatePhone('1234567').valid).toBe(true);
  });

  it('accepts a 10-digit numeric phone', () => {
    expect(validatePhone('0123456789').valid).toBe(true);
  });

  it('rejects phone with fewer than 7 digits', () => {
    expect(validatePhone('123456').valid).toBe(false);
  });

  it('rejects phone with non-numeric characters', () => {
    expect(validatePhone('+1234567890').valid).toBe(false);
  });

  it('rejects phone with spaces', () => {
    expect(validatePhone('123 4567').valid).toBe(false);
  });

  it('rejects empty string', () => {
    expect(validatePhone('').valid).toBe(false);
  });
});

describe('validateProfile', () => {
  const validProfile = {
    name: 'Alice',
    age: 30,
    email: 'alice@example.com',
    phone: '1234567',
    sex: 'female',
    currentCareer: 'Engineer',
  };

  it('returns valid for a complete, well-formed profile', () => {
    const result = validateProfile(validProfile);
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual({});
  });

  it('returns an error for each missing field', () => {
    const result = validateProfile({});
    expect(result.valid).toBe(false);
    expect(Object.keys(result.errors)).toEqual(
      expect.arrayContaining(['name', 'age', 'email', 'phone', 'sex', 'currentCareer'])
    );
  });

  it('returns an error for invalid email', () => {
    const result = validateProfile({ ...validProfile, email: 'not-an-email' });
    expect(result.valid).toBe(false);
    expect(result.errors.email).toBeDefined();
  });

  it('returns an error for invalid phone', () => {
    const result = validateProfile({ ...validProfile, phone: '123abc' });
    expect(result.valid).toBe(false);
    expect(result.errors.phone).toBeDefined();
  });

  it('returns an error only for the missing field when one field is absent', () => {
    const result = validateProfile({ ...validProfile, name: '' });
    expect(result.valid).toBe(false);
    expect(result.errors.name).toBeDefined();
    expect(result.errors.email).toBeUndefined();
  });

  it('returns false for non-object input', () => {
    expect(validateProfile(null).valid).toBe(false);
    expect(validateProfile('string').valid).toBe(false);
    expect(validateProfile(42).valid).toBe(false);
  });
});

// ─── Property-Based Tests ─────────────────────────────────────────────────────

// Feature: career-guidance-app, Property 1: Valid profile passes validation
// Validates: Requirements 1.3
describe('Property 1: Valid profile submission proceeds', () => {
  it('never produces validation errors for any well-formed profile', () => {
    const alphaNum = fc.mapToConstant(
      { num: 26, build: (i) => String.fromCharCode(97 + i) },  // a-z
      { num: 10, build: (i) => String.fromCharCode(48 + i) },  // 0-9
    );

    const validEmailArb = fc
      .tuple(
        fc.stringOf(alphaNum, { minLength: 1, maxLength: 10 }),
        fc.stringOf(alphaNum, { minLength: 1, maxLength: 10 }),
        fc.stringOf(alphaNum, { minLength: 2, maxLength: 5 })
      )
      .map(([local, domain, tld]) => `${local}@${domain}.${tld}`);

    const validPhoneArb = fc
      .stringOf(fc.constantFrom('0', '1', '2', '3', '4', '5', '6', '7', '8', '9'), {
        minLength: 7,
        maxLength: 15,
      });

    // Non-blank string: at least one non-whitespace character
    const nonBlankArb = fc.string({ minLength: 1 }).filter((s) => s.trim().length > 0);

    fc.assert(
      fc.property(
        nonBlankArb,
        fc.integer({ min: 1, max: 120 }),
        validEmailArb,
        validPhoneArb,
        nonBlankArb,
        nonBlankArb,
        (name, age, email, phone, sex, currentCareer) => {
          const result = validateProfile({ name, age, email, phone, sex, currentCareer });
          expect(result.valid).toBe(true);
          expect(result.errors).toEqual({});
        }
      ),
      { numRuns: 100 }
    );
  });
});

// Feature: career-guidance-app, Property 2: Missing fields produce per-field errors
// Validates: Requirements 1.4
describe('Property 2: Missing fields produce per-field errors', () => {
  it('produces exactly one error per missing field and no others', () => {
    const allFields = ['name', 'age', 'email', 'phone', 'sex', 'currentCareer'] as const;

    const validBase = {
      name: 'Alice',
      age: 30,
      email: 'alice@example.com',
      phone: '1234567',
      sex: 'female',
      currentCareer: 'Engineer',
    };

    // Arbitrarily pick a non-empty subset of fields to blank out
    const subsetArb = fc
      .subarray(allFields as unknown as string[], { minLength: 1 })
      .map((fields) => fields as (typeof allFields)[number][]);

    fc.assert(
      fc.property(subsetArb, (missingFields) => {
        const profile: Record<string, unknown> = { ...validBase };
        for (const field of missingFields) {
          profile[field] = '';
        }
        const result = validateProfile(profile);
        expect(result.valid).toBe(false);
        for (const field of missingFields) {
          expect(result.errors[field]).toBeDefined();
        }
        // Fields NOT in missingFields should have no error (unless email/phone format issue)
        const presentFields = allFields.filter((f) => !missingFields.includes(f));
        for (const field of presentFields) {
          expect(result.errors[field]).toBeUndefined();
        }
      }),
      { numRuns: 100 }
    );
  });
});

// Feature: career-guidance-app, Property 3: Invalid email strings are rejected
// Validates: Requirements 1.5
describe('Property 3: Invalid email is rejected', () => {
  it('rejects any string that does not conform to standard email format', () => {
    // Strings without @ are always invalid
    const noAtSignArb = fc.string().filter((s) => !s.includes('@'));

    fc.assert(
      fc.property(noAtSignArb, (email) => {
        const result = validateEmail(email);
        expect(result.valid).toBe(false);
      }),
      { numRuns: 100 }
    );
  });
});

// Feature: career-guidance-app, Property 4: Invalid phone strings are rejected
// Validates: Requirements 1.6
describe('Property 4: Invalid phone is rejected', () => {
  it('rejects any phone with non-numeric chars or fewer than 7 digits', () => {
    const nonNumericArb = fc.string().filter((s) => /\D/.test(s));
    const tooShortArb = fc
      .stringOf(fc.constantFrom('0', '1', '2', '3', '4', '5', '6', '7', '8', '9'), {
        maxLength: 6,
      });

    fc.assert(
      fc.property(fc.oneof(nonNumericArb, tooShortArb), (phone) => {
        const result = validatePhone(phone);
        expect(result.valid).toBe(false);
      }),
      { numRuns: 100 }
    );
  });
});

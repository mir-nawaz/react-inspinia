import {
  required,
  maxLength,
  minLength,
  number,
  minValue,
  email,
  alphaNumeric,
  phoneNumber
} from './validate';

describe('form validators', () => {
  describe('required', () => {
    it('returns Required for empty string', () => {
      expect(required('')).toBe('Required');
    });

    it('returns Required for undefined and null', () => {
      expect(required(undefined)).toBe('Required');
      expect(required(null)).toBe('Required');
    });

    it('returns Required for 0 because it is falsy', () => {
      expect(required(0)).toBe('Required');
    });

    it('returns undefined for a non-empty value', () => {
      expect(required('value')).toBeUndefined();
      expect(required(' ')).toBeUndefined();
    });
  });

  describe('maxLength', () => {
    const validate = maxLength(5);

    it('accepts values at the limit', () => {
      expect(validate('12345')).toBeUndefined();
    });

    it('rejects values over the limit', () => {
      expect(validate('123456')).toBe('Must be 5 characters or less');
    });

    it('ignores empty values so required can handle them', () => {
      expect(validate('')).toBeUndefined();
      expect(validate(undefined)).toBeUndefined();
    });
  });

  describe('minLength', () => {
    const validate = minLength(3);

    it('accepts values at the limit', () => {
      expect(validate('abc')).toBeUndefined();
    });

    it('rejects values under the limit', () => {
      expect(validate('ab')).toBe('Must be 3 characters or more');
    });

    it('ignores empty values', () => {
      expect(validate('')).toBeUndefined();
    });
  });

  describe('number', () => {
    it('accepts numeric values', () => {
      expect(number('42')).toBeUndefined();
      expect(number('3.14')).toBeUndefined();
      expect(number('-7')).toBeUndefined();
    });

    it('rejects non numeric values', () => {
      expect(number('abc')).toBe('Must be a number');
    });

    it('ignores empty values', () => {
      expect(number('')).toBeUndefined();
    });
  });

  describe('minValue', () => {
    const validate = minValue(18);

    it('accepts values at or above the minimum', () => {
      expect(validate(18)).toBeUndefined();
      expect(validate(21)).toBeUndefined();
      expect(validate('20')).toBeUndefined();
    });

    it('rejects values below the minimum', () => {
      expect(validate(17)).toBe('Must be at least 18');
      expect(validate('5')).toBe('Must be at least 18');
    });

    it('ignores empty values', () => {
      expect(validate('')).toBeUndefined();
    });
  });

  describe('email', () => {
    it('accepts valid addresses', () => {
      expect(email('user@example.com')).toBeUndefined();
      expect(email('first.last+tag@sub.example.co')).toBeUndefined();
    });

    it('rejects addresses without a domain or TLD', () => {
      expect(email('user@example')).toBe('Invalid email address');
      expect(email('user.example.com')).toBe('Invalid email address');
    });

    it('ignores empty values', () => {
      expect(email('')).toBeUndefined();
    });
  });

  describe('alphaNumeric', () => {
    it('accepts letters, numbers and spaces', () => {
      expect(alphaNumeric('John Doe 123')).toBeUndefined();
    });

    it('rejects special characters', () => {
      expect(alphaNumeric('John!')).toBe('Only alphanumeric characters');
      expect(alphaNumeric('a-b')).toBe('Only alphanumeric characters');
    });

    it('ignores empty values', () => {
      expect(alphaNumeric('')).toBeUndefined();
    });
  });

  describe('phoneNumber', () => {
    it('accepts ten digit numbers starting with 1-9', () => {
      expect(phoneNumber('1234567890')).toBeUndefined();
    });

    it('accepts the literal zero as a special case', () => {
      expect(phoneNumber('0')).toBeUndefined();
    });

    it('rejects a ten digit number with a leading zero', () => {
      expect(phoneNumber('0123456789')).toBe('Invalid phone number, must be 10 digits');
    });

    it('rejects too short, too long and non numeric values', () => {
      expect(phoneNumber('12345')).toBe('Invalid phone number, must be 10 digits');
      expect(phoneNumber('12345678901')).toBe('Invalid phone number, must be 10 digits');
      expect(phoneNumber('abcdefghij')).toBe('Invalid phone number, must be 10 digits');
    });

    it('ignores empty values', () => {
      expect(phoneNumber('')).toBeUndefined();
    });
  });
});

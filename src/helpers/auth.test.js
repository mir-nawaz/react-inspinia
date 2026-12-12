import { toastr } from 'react-redux-toastr';
import {
  currentUser,
  isAuth,
  login,
  setRemember,
  removeRemember,
  logout,
  authHeader
} from './auth';

jest.mock('react-redux-toastr', () => ({
  toastr: {
    success: jest.fn(),
    error: jest.fn()
  }
}));

describe('auth helpers', () => {
  beforeEach(() => {
    localStorage.clear();
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('stores the user and auth flag', () => {
      const user = { token: 'abc', name: 'Jane' };

      expect(login(user)).toBe(true);
      expect(JSON.parse(localStorage.getItem('userAuth'))).toEqual(user);
      expect(localStorage.getItem('isAuth')).toBe('true');
    });

    it('shows a success toast', () => {
      login({ token: 'abc' });
      expect(toastr.success).toHaveBeenCalledWith('Get Hired!', 'Welcome to Get Hired!');
    });

    it('defaults to an empty token object', () => {
      login();
      expect(JSON.parse(localStorage.getItem('userAuth'))).toEqual({});
    });
  });

  describe('currentUser', () => {
    it('returns the parsed stored user', () => {
      localStorage.setItem('userAuth', JSON.stringify({ name: 'Jane' }));
      expect(currentUser()).toEqual({ name: 'Jane' });
    });

    it('returns null when no user is stored', () => {
      expect(currentUser()).toBeNull();
    });
  });

  describe('isAuth', () => {
    it('returns the stored auth flag', () => {
      localStorage.setItem('isAuth', 'true');
      expect(isAuth()).toBe('true');
    });

    it('returns null when not authenticated', () => {
      expect(isAuth()).toBeNull();
    });
  });

  describe('setRemember / removeRemember', () => {
    it('stores a remembered user', () => {
      const user = { email: 'jane@example.com' };
      expect(setRemember(user)).toBe(true);
      expect(JSON.parse(localStorage.getItem('userRemember'))).toEqual(user);
    });

    it('defaults to an empty object', () => {
      setRemember();
      expect(JSON.parse(localStorage.getItem('userRemember'))).toEqual({});
    });

    it('removes the remembered user', () => {
      localStorage.setItem('userRemember', JSON.stringify({ email: 'x' }));
      expect(removeRemember()).toBe(true);
      expect(localStorage.getItem('userRemember')).toBeNull();
    });
  });

  describe('logout', () => {
    it('clears the user and auth flag', () => {
      localStorage.setItem('userAuth', JSON.stringify({ token: 'abc' }));
      localStorage.setItem('isAuth', 'true');

      expect(logout()).toBe(true);
      expect(localStorage.getItem('userAuth')).toBeNull();
      expect(localStorage.getItem('isAuth')).toBeNull();
    });
  });

  describe('authHeader', () => {
    it('is currently a stub that returns undefined', () => {
      expect(authHeader()).toBeUndefined();
    });
  });
});

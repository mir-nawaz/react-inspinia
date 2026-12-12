import { createLoadingSelector, createErrorMessageSelector } from './selectors';

describe('createLoadingSelector', () => {
  it('returns true when any tracked action is loading', () => {
    const selector = createLoadingSelector(['AUTH', 'USERS']);
    expect(selector({ loading: { AUTH: true, USERS: false } })).toBe(true);
    expect(selector({ loading: { AUTH: false, USERS: true } })).toBe(true);
  });

  it('returns false when no tracked action is loading', () => {
    const selector = createLoadingSelector(['AUTH', 'USERS']);
    expect(selector({ loading: { AUTH: false, USERS: false } })).toBe(false);
  });

  it('returns false when the state has no loading entries', () => {
    const selector = createLoadingSelector(['AUTH']);
    expect(selector({})).toBe(false);
  });
});

describe('createErrorMessageSelector', () => {
  it('returns the first available error message', () => {
    const selector = createErrorMessageSelector(['AUTH', 'USERS']);
    expect(selector({ error: { AUTH: '', USERS: 'boom' } })).toBe('boom');
  });

  it('prefers the first action in the list', () => {
    const selector = createErrorMessageSelector(['AUTH', 'USERS']);
    expect(selector({ error: { AUTH: 'first', USERS: 'second' } })).toBe('first');
  });

  it('returns an empty string when there are no errors', () => {
    const selector = createErrorMessageSelector(['AUTH']);
    expect(selector({ error: {} })).toBe('');
    expect(selector({})).toBe('');
  });
});

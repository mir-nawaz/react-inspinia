import userReducer from './user';

describe('user reducer', () => {
  it('returns the initial state', () => {
    expect(userReducer(undefined, { type: '@@INIT' })).toEqual({ auth: {} });
  });

  it('stores the payload on AUTH_SUCCESS', () => {
    const payload = { token: 'abc', name: 'Jane' };
    expect(userReducer(undefined, { type: 'AUTH_SUCCESS', payload })).toEqual({
      auth: payload
    });
  });

  it('replaces a previous auth payload', () => {
    const first = { auth: { token: 'old' } };
    expect(userReducer(first, { type: 'AUTH_SUCCESS', payload: { token: 'new' } })).toEqual({
      auth: { token: 'new' }
    });
  });

  it('returns the same state for unrelated actions', () => {
    const state = { auth: { token: 'abc' } };
    expect(userReducer(state, { type: 'SOMETHING_ELSE' })).toBe(state);
  });
});

import errorReducer from './error';

describe('error reducer', () => {
  it('returns the initial state', () => {
    expect(errorReducer(undefined, { type: '@@INIT' })).toEqual({});
  });

  it('stores the message on *_FAILURE', () => {
    const action = { type: 'AUTH_FAILURE', payload: { message: 'Invalid credentials' } };
    expect(errorReducer({}, action)).toEqual({ AUTH: 'Invalid credentials' });
  });

  it('clears the message on *_REQUEST', () => {
    expect(errorReducer({ AUTH: 'old error' }, { type: 'AUTH_REQUEST' })).toEqual({ AUTH: '' });
  });

  it('ignores *_SUCCESS actions', () => {
    const state = { AUTH: 'old error' };
    expect(errorReducer(state, { type: 'AUTH_SUCCESS' })).toBe(state);
  });

  it('keeps other error messages untouched', () => {
    const state = { AUTH: '', USERS: 'boom' };
    const action = { type: 'AUTH_FAILURE', payload: { message: 'nope' } };
    expect(errorReducer(state, action)).toEqual({ AUTH: 'nope', USERS: 'boom' });
  });

  it('ignores unrelated actions', () => {
    const state = { AUTH: 'boom' };
    expect(errorReducer(state, { type: 'LOCATION_CHANGE' })).toBe(state);
  });
});

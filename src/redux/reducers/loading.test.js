import loadingReducer from './loading';

describe('loading reducer', () => {
  it('returns the initial state', () => {
    expect(loadingReducer(undefined, { type: '@@INIT' })).toEqual({});
  });

  it('marks a request as loading on *_REQUEST', () => {
    expect(loadingReducer({}, { type: 'AUTH_REQUEST' })).toEqual({ AUTH: true });
  });

  it('marks a request as done on *_SUCCESS', () => {
    expect(loadingReducer({ AUTH: true }, { type: 'AUTH_SUCCESS' })).toEqual({ AUTH: false });
  });

  it('marks a request as done on *_FAILURE', () => {
    expect(loadingReducer({ AUTH: true }, { type: 'AUTH_FAILURE' })).toEqual({ AUTH: false });
  });

  it('keeps other request flags untouched', () => {
    const state = { AUTH: false, USERS: true };
    expect(loadingReducer(state, { type: 'AUTH_REQUEST' })).toEqual({
      AUTH: true,
      USERS: true
    });
  });

  it('ignores unrelated actions', () => {
    const state = { AUTH: true };
    expect(loadingReducer(state, { type: 'LOCATION_CHANGE' })).toBe(state);
  });
});

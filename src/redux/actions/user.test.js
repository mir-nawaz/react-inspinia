import API from '../../redux/api';
import { login } from './user';

jest.mock('../../redux/api', () => ({
  __esModule: true,
  default: { auth: jest.fn() }
}));

describe('user actions', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('dispatches AUTH_REQUEST and calls the auth API', () => {
    const dispatch = jest.fn();
    const params = { username: 'jane@example.com', password: 'secret' };

    login(params)(dispatch);

    expect(dispatch).toHaveBeenCalledWith({ type: 'AUTH_REQUEST' });
    expect(API.auth).toHaveBeenCalledTimes(1);
    expect(API.auth).toHaveBeenCalledWith('oauth/token', params, { type: 'AUTH', dispatch });
  });
});

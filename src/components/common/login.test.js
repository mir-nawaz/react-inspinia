import React from 'react';
import ReactDOM from 'react-dom';
import { act, Simulate } from 'react-dom/test-utils';
import { Provider } from 'react-redux';
import { MemoryRouter, Route } from 'react-router-dom';
import { createStore, combineReducers } from 'redux';
import { reducer as formReducer } from 'redux-form';
import { toastr } from 'react-redux-toastr';
import { isAuth } from '../../helpers/auth';
import { login } from '../../redux/actions/user';
import userReducer from '../../redux/reducers/user';
import loadingReducer from '../../redux/reducers/loading';
import errorReducer from '../../redux/reducers/error';
import Login from './login';

jest.mock('../../assets/dependencies', () => ({}));
jest.mock('react-redux-toastr', () => ({
  toastr: { success: jest.fn(), error: jest.fn() }
}));
jest.mock('../../helpers/auth', () => ({ isAuth: jest.fn() }));
jest.mock('../../redux/actions/user', () => ({
  login: jest.fn(() => ({ type: 'MOCK_LOGIN' }))
}));
jest.mock('react-icheck', () => {
  const ReactModule = require('react');
  return {
    Checkbox: (props) => ReactModule.createElement('input', {
      type: 'checkbox',
      name: props.name,
      checked: !!props.checked,
      onChange: (event) => props.onChange(event, event.target.checked)
    })
  };
});
jest.mock('react-icheck/lib/EnhancedSwitch', () => {
  const Switch = () => null;
  Switch.propTypes = {};
  return { __esModule: true, default: Switch };
});

let container;

function renderLogin(preloadedState = {}) {
  const store = createStore(
    combineReducers({
      user: userReducer,
      loading: loadingReducer,
      error: errorReducer,
      form: formReducer
    }),
    preloadedState
  );
  container = document.createElement('div');
  ReactDOM.render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/login']}>
        <Route path="/login" component={Login} />
        <Route path="/app/home" render={() => <div>APP HOME</div>} />
      </MemoryRouter>
    </Provider>,
    container
  );
  return store;
}

function change(selector, value) {
  act(() => {
    Simulate.change(container.querySelector(selector), { target: { value } });
  });
}

function submit() {
  act(() => {
    Simulate.submit(container.querySelector('form'));
  });
}

describe('Login page', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    isAuth.mockReturnValue(null);
  });

  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  it('renders the login copy and form', () => {
    renderLogin();

    expect(container.textContent).toContain('Get Hired!');
    expect(container.textContent).toContain('Login in. To see it in action.');
    expect(container.querySelector('#email')).not.toBeNull();
    expect(container.querySelector('#password')).not.toBeNull();
    expect(container.querySelector('#btnLogin')).not.toBeNull();
  });

  it('renders the forgot password, register and activate links', () => {
    renderLogin();

    expect(container.textContent).toContain('Forgot Password?');
    expect(container.textContent).toContain("Don't have an account?");
    expect(container.textContent).toContain('Activate Account');
    expect(container.textContent).toContain('Register');
  });

  it('shows the loading spinner while authenticating', () => {
    renderLogin({ loading: { AUTH: true } });

    expect(container.querySelector('.lds-roller')).not.toBeNull();
    expect(container.querySelector('#btnLogin')).toBeNull();
  });

  it('shows the api error as a toast', () => {
    renderLogin({ error: { AUTH: 'Invalid credentials' } });

    expect(toastr.error).toHaveBeenCalledWith('Get Hired!', 'Invalid credentials');
  });

  it('dispatches the login action with the oauth payload', () => {
    renderLogin();

    change('#email', 'jane@example.com');
    change('#password', 'secret');
    submit();

    expect(login).toHaveBeenCalledTimes(1);
    expect(login).toHaveBeenCalledWith({
      grant_type: 'password',
      client_id: 'client1',
      client_secret: 'secret',
      username: 'jane@example.com',
      password: 'secret'
    });
  });

  it('redirects to the app home when already authenticated', () => {
    isAuth.mockReturnValue('true');
    renderLogin({ user: { auth: { token: 'abc' } } });

    expect(container.textContent).toContain('APP HOME');
  });

  it('does not redirect when there is no auth payload', () => {
    isAuth.mockReturnValue('true');
    renderLogin({ user: { auth: {} } });

    expect(container.textContent).not.toContain('APP HOME');
  });
});

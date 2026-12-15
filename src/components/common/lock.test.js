import React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { createStore, combineReducers } from 'redux';
import { reducer as formReducer } from 'redux-form';
import { toastr } from 'react-redux-toastr';
import userReducer from '../../redux/reducers/user';
import loadingReducer from '../../redux/reducers/loading';
import errorReducer from '../../redux/reducers/error';
import Lock from './lock';

jest.mock('../../assets/dependencies', () => ({}));
jest.mock('react-redux-toastr', () => ({
  toastr: { success: jest.fn(), error: jest.fn() }
}));
jest.mock('../../helpers/auth', () => ({ isAuth: jest.fn(() => null) }));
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

function renderLock(preloadedState = {}) {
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
      <MemoryRouter initialEntries={['/lock']}>
        <Lock />
      </MemoryRouter>
    </Provider>,
    container
  );
  return store;
}

describe('Lock page', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  it('renders the lock screen copy and form', () => {
    renderLock();

    expect(container.textContent).toContain('LOCKED');
    expect(container.textContent).toContain('SCREEN');
    expect(container.textContent).toContain('John Smith');
    expect(container.querySelector('#password').type).toBe('password');
    expect(container.querySelector('button[type="submit"]').textContent.trim()).toBe('Unlock');
  });

  it('renders the account switch link', () => {
    renderLock();
    expect(container.textContent).toContain('Not this account?');
  });

  it('shows the loading spinner while authenticating', () => {
    renderLock({ loading: { AUTH: true } });
    expect(container.querySelector('.lds-roller')).not.toBeNull();
  });

  it('shows the api error as a toast', () => {
    renderLock({ error: { AUTH: 'Invalid credentials' } });
    expect(toastr.error).toHaveBeenCalledWith('Get Hired!', 'Invalid credentials');
  });
});

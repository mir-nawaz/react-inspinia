import React from 'react';
import ReactDOM from 'react-dom';
import { act, Simulate } from 'react-dom/test-utils';
import { Provider } from 'react-redux';
import { MemoryRouter, Route } from 'react-router-dom';
import { createStore, combineReducers } from 'redux';
import { reducer as formReducer } from 'redux-form';
import { toastr } from 'react-redux-toastr';
import Register from './register';

jest.mock('../../assets/dependencies', () => ({}));
jest.mock('react-redux-toastr', () => ({
  toastr: { success: jest.fn(), error: jest.fn() }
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

function renderRegister() {
  const store = createStore(combineReducers({ form: formReducer }));
  container = document.createElement('div');
  ReactDOM.render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/register']}>
        <Register />
        <Route path="/login" render={() => <div>LOGIN TARGET</div>} />
      </MemoryRouter>
    </Provider>,
    container
  );
  return container;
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

function fillValidForm() {
  change('#name', 'John Doe');
  change('#phone', '1234567890');
  change('#email', 'jane@example.com');
  change('#password', 'secret');
}

describe('Register page', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  it('renders the register copy and form', () => {
    renderRegister();

    expect(container.textContent).toContain('Get Hired!');
    expect(container.textContent).toContain('Create account to see it in action.');
    expect(container.querySelector('#name')).not.toBeNull();
    expect(container.querySelector('#register_button')).not.toBeNull();
  });

  it('renders the login and activate links', () => {
    renderRegister();

    expect(container.textContent).toContain('Activate your account?');
    expect(container.textContent).toContain('Already have an account?');
    expect(container.querySelector('#login_button').textContent).toBe('Login');
  });

  it('shows a success toast and redirects to login on register', () => {
    renderRegister();

    fillValidForm();
    submit();

    expect(toastr.success).toHaveBeenCalledWith(
      'Get Hired!',
      'Welcome to Get Hired! Please login to see magic in action'
    );
    expect(container.textContent).toContain('LOGIN TARGET');
  });

  it('does not register with an invalid form', () => {
    renderRegister();

    change('#email', 'bad');
    submit();

    expect(toastr.success).not.toHaveBeenCalled();
    expect(container.textContent).not.toContain('LOGIN TARGET');
  });
});

import React from 'react';
import ReactDOM from 'react-dom';
import { act, Simulate } from 'react-dom/test-utils';
import { Provider } from 'react-redux';
import { MemoryRouter, Route } from 'react-router-dom';
import { createStore, combineReducers } from 'redux';
import { reducer as formReducer } from 'redux-form';
import { toastr } from 'react-redux-toastr';
import Activate from './activate';

jest.mock('../../assets/dependencies', () => ({}));
jest.mock('react-redux-toastr', () => ({
  toastr: { success: jest.fn(), error: jest.fn() }
}));
jest.mock('react-icheck/lib/EnhancedSwitch', () => {
  const Switch = () => null;
  Switch.propTypes = {};
  return { __esModule: true, default: Switch };
});

let container;

function renderActivate() {
  const store = createStore(combineReducers({ form: formReducer }));
  container = document.createElement('div');
  ReactDOM.render(
    <Provider store={store}>
      <MemoryRouter initialEntries={['/activate']}>
        <Activate />
        <Route path="/login" render={() => <div>LOGIN TARGET</div>} />
      </MemoryRouter>
    </Provider>,
    container
  );
  return container;
}

function change(value) {
  act(() => {
    Simulate.change(container.querySelector('#email'), { target: { value } });
  });
}

function submit() {
  act(() => {
    Simulate.submit(container.querySelector('form'));
  });
}

describe('Activate page', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  it('renders the validated activate form instead of a bare input', () => {
    renderActivate();

    expect(container.querySelector('#btnActivate')).not.toBeNull();
    expect(container.querySelector('#btnLogin')).toBeNull();
    expect(container.querySelector('#email')).not.toBeNull();
  });

  it('renders the activation copy and form controls', () => {
    renderActivate();

    expect(container.textContent).toContain('Get Hired!');
    expect(container.textContent).toContain('Activate account to see it in action.');
    expect(container.querySelector('input[name="email"]').placeholder).toBe('Email');
    expect(container.querySelector('#btnActivate').textContent.trim()).toBe('Activate');
  });

  it('renders the register and login links', () => {
    renderActivate();

    expect(container.textContent).toContain("Don't have an account?");
    expect(container.textContent).toContain('Already have an active account?');
    expect(container.textContent).toContain('Copyright');
  });

  it('keeps Activate disabled until a valid email is entered', () => {
    renderActivate();

    expect(container.querySelector('#btnActivate').disabled).toBe(true);

    change('jane@example.com');

    expect(container.querySelector('#btnActivate').disabled).toBe(false);
  });

  it('shows a success toast and redirects to login on submit', () => {
    renderActivate();

    change('jane@example.com');
    submit();

    expect(toastr.success).toHaveBeenCalledWith(
      'Get Hired!',
      'You account is activated. Please login to see magic in action.'
    );
    expect(container.textContent).toContain('LOGIN TARGET');
  });

  it('does not activate with an invalid email', () => {
    renderActivate();

    change('bad');
    submit();

    expect(toastr.success).not.toHaveBeenCalled();
    expect(container.textContent).not.toContain('LOGIN TARGET');
  });
});

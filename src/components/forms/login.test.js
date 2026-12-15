import React from 'react';
import ReactDOM from 'react-dom';
import { act, Simulate } from 'react-dom/test-utils';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { createStore, combineReducers } from 'redux';
import { reducer as formReducer } from 'redux-form';
import LoginForm from './login';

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

let container;

function renderForm(onSubmit = jest.fn()) {
  const store = createStore(combineReducers({ form: formReducer }));
  container = document.createElement('div');
  ReactDOM.render(
    <Provider store={store}>
      <MemoryRouter>
        <LoginForm onSubmit={onSubmit} />
      </MemoryRouter>
    </Provider>,
    container
  );
  return onSubmit;
}

function change(selector, value) {
  act(() => {
    Simulate.change(container.querySelector(selector), { target: { value } });
  });
}

function blur(selector) {
  act(() => {
    Simulate.blur(container.querySelector(selector));
  });
}

function submit() {
  act(() => {
    Simulate.submit(container.querySelector('form'));
  });
}

describe('LoginForm', () => {
  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  it('renders the email, password and remember fields', () => {
    renderForm();

    expect(container.querySelector('#email')).not.toBeNull();
    expect(container.querySelector('#password').type).toBe('password');
    expect(container.querySelector('input[type="checkbox"]')).not.toBeNull();
    expect(container.querySelector('#btnLogin').textContent.trim()).toBe('Login');
  });

  it('keeps the submit button disabled while the form is pristine', () => {
    renderForm();
    expect(container.querySelector('#btnLogin').disabled).toBe(true);
  });

  it('shows a required error for an empty email after blur', () => {
    renderForm();

    change('#email', '');
    blur('#email');

    expect(container.querySelector('.error').textContent.trim()).toBe('Required');
    expect(container.querySelector('#btnLogin').disabled).toBe(true);
  });

  it('shows an invalid email error', () => {
    renderForm();

    change('#email', 'not-an-email');
    blur('#email');

    expect(container.querySelector('.error').textContent.trim()).toBe('Invalid email address');
    expect(container.querySelector('#btnLogin').disabled).toBe(true);
  });

  it('enables submit once valid credentials are entered', () => {
    renderForm();

    change('#email', 'jane@example.com');
    change('#password', 'secret');

    expect(container.querySelector('#btnLogin').disabled).toBe(false);
  });

  it('does not submit an invalid form', () => {
    const onSubmit = renderForm();

    change('#email', 'bad');
    change('#password', 'secret');
    submit();

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits the form values when valid', () => {
    const onSubmit = renderForm();

    change('#email', 'jane@example.com');
    change('#password', 'secret');
    submit();

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0]).toEqual({
      email: 'jane@example.com',
      password: 'secret'
    });
  });
});

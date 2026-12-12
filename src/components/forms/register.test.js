import React from 'react';
import ReactDOM from 'react-dom';
import { act, Simulate } from 'react-dom/test-utils';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { createStore, combineReducers } from 'redux';
import { reducer as formReducer } from 'redux-form';
import RegisterForm from './register';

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
        <RegisterForm onSubmit={onSubmit} />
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

function fillValidForm() {
  change('#name', 'John Doe');
  change('#phone', '1234567890');
  change('#email', 'jane@example.com');
  change('#password', 'secret');
}

describe('RegisterForm', () => {
  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  it('renders the name, phone, email, password and policy fields', () => {
    renderForm();

    expect(container.querySelector('#name')).not.toBeNull();
    expect(container.querySelector('#phone')).not.toBeNull();
    expect(container.querySelector('#email')).not.toBeNull();
    expect(container.querySelector('#password').type).toBe('password');
    expect(container.querySelector('input[type="checkbox"]')).not.toBeNull();
    expect(container.querySelector('#register_button').textContent.trim()).toBe('Register');
  });

  it('keeps submit disabled while pristine', () => {
    renderForm();
    expect(container.querySelector('#register_button').disabled).toBe(true);
  });

  it('requires every text field', () => {
    renderForm();

    ['#name', '#phone', '#email', '#password'].forEach((selector) => {
      blur(selector);
    });

    const errors = Array.from(container.querySelectorAll('.error')).map((node) => node.textContent.trim());
    expect(errors).toEqual(['Required', 'Required', 'Required', 'Required']);
  });

  it('validates the name, phone and email formats', () => {
    renderForm();

    change('#name', 'John!');
    blur('#name');
    change('#phone', '12345');
    blur('#phone');
    change('#email', 'not-an-email');
    blur('#email');

    const errors = Array.from(container.querySelectorAll('.error')).map((node) => node.textContent.trim());
    expect(errors).toEqual([
      'Only alphanumeric characters',
      'Invalid phone number, must be 10 digits',
      'Invalid email address'
    ]);
  });

  it('enables submit once all values are valid', () => {
    renderForm();

    fillValidForm();

    expect(container.querySelector('#register_button').disabled).toBe(false);
  });

  it('does not submit an invalid form', () => {
    const onSubmit = renderForm();

    change('#email', 'bad');
    submit();

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits the form values when valid', () => {
    const onSubmit = renderForm();

    fillValidForm();
    submit();

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0]).toMatchObject({
      name: 'John Doe',
      phone: '1234567890',
      email: 'jane@example.com',
      password: 'secret'
    });
  });
});

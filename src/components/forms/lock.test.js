import React from 'react';
import ReactDOM from 'react-dom';
import { act, Simulate } from 'react-dom/test-utils';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { createStore, combineReducers } from 'redux';
import { reducer as formReducer } from 'redux-form';
import LockForm from './lock';

let container;

function renderForm(onSubmit = jest.fn()) {
  const store = createStore(combineReducers({ form: formReducer }));
  container = document.createElement('div');
  ReactDOM.render(
    <Provider store={store}>
      <MemoryRouter>
        <LockForm onSubmit={onSubmit} />
      </MemoryRouter>
    </Provider>,
    container
  );
  return onSubmit;
}

function change(value) {
  act(() => {
    Simulate.change(container.querySelector('#password'), { target: { value } });
  });
}

function blur() {
  act(() => {
    Simulate.blur(container.querySelector('#password'));
  });
}

function submit() {
  act(() => {
    Simulate.submit(container.querySelector('form'));
  });
}

function submitButton() {
  return container.querySelector('button[type="submit"]');
}

describe('LockForm', () => {
  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  it('renders a password field and an unlock button', () => {
    renderForm();

    expect(container.querySelector('#password').type).toBe('password');
    expect(submitButton().textContent.trim()).toBe('Unlock');
    expect(submitButton().disabled).toBe(true);
  });

  it('requires a password', () => {
    renderForm();

    blur();

    expect(container.querySelector('.error').textContent.trim()).toBe('Required');
    expect(submitButton().disabled).toBe(true);
  });

  it('requires at least three characters', () => {
    renderForm();

    change('ab');
    blur();

    expect(container.querySelector('.error').textContent.trim()).toBe('Must be 3 characters or more');
    expect(submitButton().disabled).toBe(true);
  });

  it('enables submit for a valid password', () => {
    renderForm();

    change('abc');

    expect(container.querySelector('.error')).toBeNull();
    expect(submitButton().disabled).toBe(false);
  });

  it('warns about very long passwords', () => {
    renderForm();

    change('abcdefghijklmnop');
    blur();

    expect(container.querySelector('.warn').textContent.trim()).toBe('Hmm, you have a very strong password ...');
    expect(submitButton().disabled).toBe(false);
  });

  it('submits the password', () => {
    const onSubmit = renderForm();

    change('abc');
    submit();

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0]).toEqual({ password: 'abc' });
  });
});

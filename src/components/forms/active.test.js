import React from 'react';
import ReactDOM from 'react-dom';
import { act, Simulate } from 'react-dom/test-utils';
import { Provider } from 'react-redux';
import { MemoryRouter } from 'react-router-dom';
import { createStore, combineReducers } from 'redux';
import { reducer as formReducer } from 'redux-form';
import ActivateForm from './active';

let container;

function renderForm(onSubmit = jest.fn()) {
  const store = createStore(combineReducers({ form: formReducer }));
  container = document.createElement('div');
  ReactDOM.render(
    <Provider store={store}>
      <MemoryRouter>
        <ActivateForm onSubmit={onSubmit} />
      </MemoryRouter>
    </Provider>,
    container
  );
  return onSubmit;
}

function change(value) {
  act(() => {
    Simulate.change(container.querySelector('#email'), { target: { value } });
  });
}

function blur() {
  act(() => {
    Simulate.blur(container.querySelector('#email'));
  });
}

function submit() {
  act(() => {
    Simulate.submit(container.querySelector('form'));
  });
}

function button() {
  return container.querySelector('#btnActivate');
}

describe('ActivateForm', () => {
  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  it('renders an email field and the Activate button', () => {
    renderForm();

    expect(container.querySelector('#email')).not.toBeNull();
    expect(button().textContent.trim()).toBe('Activate');
    expect(button().disabled).toBe(true);
  });

  it('requires an email address', () => {
    renderForm();

    blur();

    expect(container.querySelector('.error').textContent.trim()).toBe('Required');
    expect(button().disabled).toBe(true);
  });

  it('rejects an invalid email address', () => {
    renderForm();

    change('not-an-email');
    blur();

    expect(container.querySelector('.error').textContent.trim()).toBe('Invalid email address');
    expect(button().disabled).toBe(true);
  });

  it('enables submit for a valid email address', () => {
    renderForm();

    change('jane@example.com');

    expect(container.querySelector('.error')).toBeNull();
    expect(button().disabled).toBe(false);
  });

  it('does not submit an invalid form', () => {
    const onSubmit = renderForm();

    change('bad');
    submit();

    expect(onSubmit).not.toHaveBeenCalled();
  });

  it('submits the email address when valid', () => {
    const onSubmit = renderForm();

    change('jane@example.com');
    submit();

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onSubmit.mock.calls[0][0]).toEqual({ email: 'jane@example.com' });
  });
});

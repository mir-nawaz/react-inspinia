import React from 'react';
import ReactDOM from 'react-dom';
import { Simulate } from 'react-dom/test-utils';
import RenderField from './renderField';

let container;

function renderField(overrides = {}) {
  const baseInput = {
    name: 'email',
    value: '',
    onChange: jest.fn(),
    onBlur: jest.fn()
  };
  const baseMeta = { touched: false };
  const props = {
    placeholder: 'Email',
    type: 'text',
    ...overrides,
    input: { ...baseInput, ...overrides.input },
    meta: { ...baseMeta, ...overrides.meta }
  };

  container = document.createElement('div');
  ReactDOM.render(<RenderField {...props} />, container);
  return props;
}

describe('RenderField', () => {
  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  it('renders the input with the redux-form input props', () => {
    renderField();
    const input = container.querySelector('input');

    expect(input).not.toBeNull();
    expect(input.id).toBe('email');
    expect(input.name).toBe('email');
    expect(input.placeholder).toBe('Email');
    expect(input.type).toBe('text');
  });

  it('renders a label only when one is provided', () => {
    renderField();
    expect(container.querySelector('label')).toBeNull();

    renderField({ label: 'Email address' });
    expect(container.querySelector('label').textContent).toBe('Email address');
  });

  it('renders the icon only when fa is provided', () => {
    renderField();
    expect(container.querySelector('.input-group-addon')).toBeNull();

    renderField({ fa: 'fa fa-at' });
    const icon = container.querySelector('.input-group-addon i');
    expect(icon.className).toBe('fa fa-at');
  });

  it('forwards changes to the redux-form input handler', () => {
    const props = renderField();
    Simulate.change(container.querySelector('input'), { target: { value: 'jane@example.com' } });

    expect(props.input.onChange).toHaveBeenCalledTimes(1);
    expect(props.input.onChange.mock.calls[0][0].target.value).toBe('jane@example.com');
  });

  it('does not show validation output before the field is touched', () => {
    renderField({ meta: { touched: false, error: 'Required' } });
    expect(container.querySelector('.error')).toBeNull();
    expect(container.querySelector('.warn')).toBeNull();
  });

  it('shows the error when touched with an error', () => {
    renderField({ meta: { touched: true, error: 'Required' } });
    expect(container.querySelector('.error').textContent.trim()).toBe('Required');
  });

  it('shows the warning when touched with a warning and no error', () => {
    renderField({ meta: { touched: true, warning: 'Looks odd' } });
    expect(container.querySelector('.warn').textContent.trim()).toBe('Looks odd');
    expect(container.querySelector('.error')).toBeNull();
  });

  it('prefers the error over the warning', () => {
    renderField({ meta: { touched: true, error: 'Required', warning: 'Looks odd' } });
    expect(container.querySelector('.error').textContent.trim()).toBe('Required');
    expect(container.querySelector('.warn')).toBeNull();
  });
});

import React from 'react';
import ReactDOM from 'react-dom';
import { act, Simulate } from 'react-dom/test-utils';
import { MemoryRouter, Route } from 'react-router-dom';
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
  container = document.createElement('div');
  ReactDOM.render(
    <MemoryRouter initialEntries={['/activate']}>
      <Activate />
      <Route path="/login" render={() => <div>LOGIN TARGET</div>} />
    </MemoryRouter>,
    container
  );
  return container;
}

describe('Activate', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  it('renders the activation copy and form controls', () => {
    renderActivate();

    expect(container.textContent).toContain('Get Hired!');
    expect(container.textContent).toContain('Activate account to see it in action.');
    expect(container.querySelector('input[name="email"]').placeholder).toBe('Email');
    expect(container.querySelector('#btnLogin').textContent).toBe('Activate');
  });

  it('renders the register and login links', () => {
    renderActivate();

    expect(container.textContent).toContain("Don't have an account?");
    expect(container.textContent).toContain('Already have an active account?');
    expect(container.textContent).toContain('Copyright');
  });

  it('shows a success toast and redirects to login on activate', () => {
    renderActivate();

    act(() => {
      Simulate.click(container.querySelector('#btnLogin'));
    });

    expect(toastr.success).toHaveBeenCalledWith(
      'Get Hired!',
      'You account is activated. Please login to see magic in action.'
    );
    expect(container.textContent).toContain('LOGIN TARGET');
  });
});

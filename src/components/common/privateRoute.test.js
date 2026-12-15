import React from 'react';
import ReactDOM from 'react-dom';
import { MemoryRouter, Route } from 'react-router-dom';
import { isAuth } from '../../helpers/auth';
import PrivateRoute from './privateRoute';

jest.mock('../../helpers/auth', () => ({ isAuth: jest.fn() }));

const PrivatePage = () => <div>PRIVATE PAGE</div>;

let container;

function renderAt(path) {
  container = document.createElement('div');
  ReactDOM.render(
    <MemoryRouter initialEntries={[path]}>
      <PrivateRoute path="/app" component={PrivatePage} />
      <Route path="/login" render={() => <div>LOGIN PAGE</div>} />
    </MemoryRouter>,
    container
  );
  return container;
}

describe('PrivateRoute', () => {
  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  it('renders the private component when the user is authenticated', () => {
    isAuth.mockReturnValue('true');
    expect(renderAt('/app').textContent).toContain('PRIVATE PAGE');
  });

  it('redirects unauthenticated users to login', () => {
    isAuth.mockReturnValue(null);
    const text = renderAt('/app').textContent;
    expect(text).toContain('LOGIN PAGE');
    expect(text).not.toContain('PRIVATE PAGE');
  });

  it('does not render anything for a non matching path', () => {
    isAuth.mockReturnValue('true');
    expect(renderAt('/somewhere-else').textContent).toBe('');
  });
});

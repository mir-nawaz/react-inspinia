import React from 'react';
import ReactDOM from 'react-dom';
import { MemoryRouter, Route } from 'react-router-dom';
import { isAuth } from '../../helpers/auth';
import PublicRoute from './publicRoute';

jest.mock('../../helpers/auth', () => ({ isAuth: jest.fn() }));

const PublicPage = () => <div>PUBLIC PAGE</div>;

let container;

function renderAt(path) {
  container = document.createElement('div');
  ReactDOM.render(
    <MemoryRouter initialEntries={[path]}>
      <PublicRoute path="/login" component={PublicPage} />
      <Route path="/app/home" render={() => <div>APP HOME</div>} />
    </MemoryRouter>,
    container
  );
  return container;
}

describe('PublicRoute', () => {
  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  it('renders the public component when the user is not authenticated', () => {
    isAuth.mockReturnValue(null);
    expect(renderAt('/login').textContent).toContain('PUBLIC PAGE');
  });

  it('redirects authenticated users to the app home', () => {
    isAuth.mockReturnValue('true');
    const text = renderAt('/login').textContent;
    expect(text).toContain('APP HOME');
    expect(text).not.toContain('PUBLIC PAGE');
  });

  it('does not render anything for a non matching path', () => {
    isAuth.mockReturnValue(null);
    expect(renderAt('/somewhere-else').textContent).toBe('');
  });
});

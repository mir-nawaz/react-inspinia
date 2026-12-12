import React from 'react';
import ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';
import App from './App';

let container;

function renderApp() {
  container = document.createElement('div');
  ReactDOM.render(<App />, container);
  return container;
}

describe('App', () => {
  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
    window.location.hash = '';
  });

  it('renders without crashing', () => {
    expect(renderApp()).not.toBeNull();
  });

  it('renders the landing page at the root route', () => {
    renderApp();

    expect(container.querySelector('nav.fixed-top')).not.toBeNull();
    expect(container.textContent).toContain('Develop');
  });

  it('renders the not found page for an unknown route', () => {
    act(() => {
      window.location.hash = '#/does-not-exist';
    });
    renderApp();

    expect(container.textContent).toContain('Route Not Found');
  });
});

import React from 'react';
import ReactDOM from 'react-dom';
import NotFound from './notFound';

jest.mock('../../assets/dependencies', () => ({}));

let container;

describe('NotFound', () => {
  beforeEach(() => {
    container = document.createElement('div');
    ReactDOM.render(<NotFound />, container);
  });

  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  it('renders the not found message', () => {
    expect(container.textContent).toContain('Route Not Found');
  });

  it('renders the logo and heading', () => {
    expect(container.querySelector('.logo-name').textContent.trim()).toBe('M+');
    expect(container.querySelector('h3').textContent.trim()).toBe('Get Hired!');
  });
});

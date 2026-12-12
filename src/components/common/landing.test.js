import React from 'react';
import ReactDOM from 'react-dom';
import { MemoryRouter } from 'react-router-dom';
import Landing from './landing';

jest.mock('../../assets/dependencies', () => ({}));
jest.mock('../../theme/slider', () => {
  const ReactModule = require('react');
  const SliderStub = () => ReactModule.createElement('div', { 'data-testid': 'slider' });
  return { __esModule: true, default: SliderStub };
});

let container;

function renderLanding() {
  container = document.createElement('div');
  ReactDOM.render(
    <MemoryRouter>
      <Landing />
    </MemoryRouter>,
    container
  );
  return container;
}

describe('Landing', () => {
  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
    window.pageYOffset = 0;
  });

  it('renders the fixed navigation with the static gray background', () => {
    renderLanding();
    const nav = container.querySelector('nav');

    expect(nav.classList.contains('fixed-top')).toBe(true);
    expect(nav.classList.contains('navbar-dark')).toBe(true);
    expect(nav.classList.contains('gray-bg')).toBe(true);
    expect(nav.classList.contains('navbar-scroll')).toBe(false);
  });

  it('renders the Home, Register and Login links', () => {
    renderLanding();

    expect(container.querySelector('#home').textContent).toContain('Home');
    expect(container.querySelector('#register').textContent).toBe('Register');
    expect(container.querySelector('#login').textContent).toBe('Login');
  });

  it('marks Home as the current page for screen readers', () => {
    renderLanding();
    expect(container.querySelector('#home .sr-only').textContent).toBe('(current)');
  });

  it('does not change the navbar class when the page is scrolled', () => {
    renderLanding();
    const nav = container.querySelector('nav');
    const classNameBefore = nav.className;

    window.pageYOffset = 500;
    window.dispatchEvent(new Event('scroll'));

    expect(container.querySelector('nav').className).toBe(classNameBefore);
    expect(container.querySelector('nav').classList.contains('gray-bg')).toBe(true);
  });

  it('renders the slider and the feature sections', () => {
    renderLanding();

    expect(container.querySelector('[data-testid="slider"]')).not.toBeNull();
    expect(container.textContent).toContain('Develop');
    expect(container.textContent).toContain('Demonstrate');
    expect(container.textContent).toContain('Integrate');
    expect(container.textContent).toContain('Utilize');
  });
});

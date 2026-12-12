import React from 'react';
import ReactDOM from 'react-dom';
import { act, Simulate } from 'react-dom/test-utils';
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

function nav() {
  return container.querySelector('nav');
}

function scrollTo(offset) {
  act(() => {
    window.pageYOffset = offset;
    window.dispatchEvent(new Event('scroll'));
  });
}

describe('Landing top bar', () => {
  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
    window.pageYOffset = 0;
    jest.restoreAllMocks();
  });

  it('uses the light scroll navbar instead of the dark static navbar', () => {
    renderLanding();

    expect(nav().classList.contains('navbar-light')).toBe(true);
    expect(nav().classList.contains('navbar-scroll')).toBe(true);
    expect(nav().classList.contains('navbar-dark')).toBe(false);
  });

  it('starts without a solid background at the top of the page', () => {
    renderLanding();

    expect(nav().classList.contains('gray-bg')).toBe(false);
  });

  it('adds the solid background once scrolled to the 200px threshold', () => {
    renderLanding();

    scrollTo(199);
    expect(nav().classList.contains('gray-bg')).toBe(false);

    scrollTo(200);
    expect(nav().classList.contains('gray-bg')).toBe(true);
  });

  it('removes the solid background when scrolled back to the top', () => {
    renderLanding();

    scrollTo(300);
    expect(nav().classList.contains('gray-bg')).toBe(true);

    scrollTo(0);
    expect(nav().classList.contains('gray-bg')).toBe(false);
  });

  it('subscribes to scroll on mount and unsubscribes on unmount', () => {
    const addSpy = jest.spyOn(window, 'addEventListener');
    const removeSpy = jest.spyOn(window, 'removeEventListener');

    renderLanding();
    const scrollCall = addSpy.mock.calls.find((call) => call[0] === 'scroll');
    expect(scrollCall).toBeDefined();

    ReactDOM.unmountComponentAtNode(container);

    expect(removeSpy).toHaveBeenCalledWith('scroll', scrollCall[1]);
  });

  it('marks Home as active and drops the screen-reader only label', () => {
    renderLanding();
    const home = container.querySelector('#home');

    expect(home.classList.contains('active')).toBe(true);
    expect(container.querySelector('#home .sr-only')).toBeNull();
  });

  it('moves the active state to Register on hover and back on leave', () => {
    renderLanding();
    const home = container.querySelector('#home');
    const register = container.querySelector('#register');

    act(() => {
      Simulate.mouseEnter(register);
    });
    expect(register.classList.contains('active')).toBe(true);
    expect(home.classList.contains('active')).toBe(false);

    act(() => {
      Simulate.mouseLeave(register);
    });
    expect(register.classList.contains('active')).toBe(false);
    expect(home.classList.contains('active')).toBe(true);
  });

  it('moves the active state to Login on hover and back on leave', () => {
    renderLanding();
    const home = container.querySelector('#home');
    const loginLink = container.querySelector('#login');

    act(() => {
      Simulate.mouseEnter(loginLink);
    });
    expect(loginLink.classList.contains('active')).toBe(true);
    expect(home.classList.contains('active')).toBe(false);

    act(() => {
      Simulate.mouseLeave(loginLink);
    });
    expect(loginLink.classList.contains('active')).toBe(false);
    expect(home.classList.contains('active')).toBe(true);
  });

  it('still renders the slider and feature sections', () => {
    renderLanding();

    expect(container.querySelector('[data-testid="slider"]')).not.toBeNull();
    expect(container.textContent).toContain('Develop');
  });
});

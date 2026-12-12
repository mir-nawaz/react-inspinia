import $ from 'jquery';
import { correctHeight, detectBody, smoothlyMenu } from './helpers';

jest.mock('jquery', () => jest.fn());

function makeElement(overrides = {}) {
  return {
    height: jest.fn(() => 0),
    width: jest.fn(() => 0),
    css: jest.fn(),
    hasClass: jest.fn(() => false),
    addClass: jest.fn(),
    removeClass: jest.fn(),
    hide: jest.fn(),
    fadeIn: jest.fn(),
    removeAttr: jest.fn(),
    ...overrides
  };
}

function setup(options = {}) {
  const bodyClasses = options.bodyClasses || [];
  const pageWrapper = makeElement({ height: jest.fn(() => options.pageWrapperHeight || 0) });
  const navbar = makeElement({ height: jest.fn(() => options.navbarHeight || 0) });
  const windowEl = makeElement({ height: jest.fn(() => options.windowHeight || 0) });
  const documentEl = makeElement({ width: jest.fn(() => options.documentWidth || 0) });
  const body = makeElement({
    hasClass: jest.fn((name) => bodyClasses.indexOf(name) !== -1)
  });
  const sideMenu = makeElement();
  const elements = {
    '#page-wrapper': pageWrapper,
    'nav.navbar-default': navbar,
    body,
    '#side-menu': sideMenu
  };

  $.mockImplementation((selector) => {
    if (selector === window) {
      return windowEl;
    }
    if (selector === document) {
      return documentEl;
    }
    return elements[selector];
  });

  return { pageWrapper, navbar, windowEl, documentEl, body, sideMenu };
}

describe('theme helpers', () => {
  afterEach(() => {
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  describe('correctHeight', () => {
    it('uses the navbar height when it is taller than the wrapper', () => {
      const { pageWrapper } = setup({ navbarHeight: 600, pageWrapperHeight: 400, windowHeight: 1000 });

      correctHeight();

      expect(pageWrapper.css).toHaveBeenCalledTimes(1);
      expect(pageWrapper.css).toHaveBeenCalledWith('min-height', '600px');
    });

    it('uses the window height when the navbar is shorter than the window', () => {
      const { pageWrapper } = setup({ navbarHeight: 500, pageWrapperHeight: 600, windowHeight: 1000 });

      correctHeight();

      expect(pageWrapper.css).toHaveBeenCalledWith('min-height', '1000px');
    });

    it('uses the navbar height when the navbar is taller than the window', () => {
      const { pageWrapper } = setup({ navbarHeight: 800, pageWrapperHeight: 900, windowHeight: 700 });

      correctHeight();

      expect(pageWrapper.css).toHaveBeenCalledWith('min-height', '800px');
    });

    it('keeps the navbar height for fixed navigation taller than the wrapper', () => {
      const { pageWrapper } = setup({
        navbarHeight: 600,
        pageWrapperHeight: 400,
        windowHeight: 1000,
        bodyClasses: ['fixed-nav']
      });

      correctHeight();

      expect(pageWrapper.css).toHaveBeenCalledTimes(2);
      expect(pageWrapper.css).toHaveBeenNthCalledWith(1, 'min-height', '600px');
      expect(pageWrapper.css).toHaveBeenNthCalledWith(2, 'min-height', '600px');
    });

    it('subtracts the fixed navigation offset from the window height', () => {
      const { pageWrapper } = setup({
        navbarHeight: 500,
        pageWrapperHeight: 600,
        windowHeight: 1000,
        bodyClasses: ['fixed-nav']
      });

      correctHeight();

      expect(pageWrapper.css).toHaveBeenNthCalledWith(1, 'min-height', '1000px');
      expect(pageWrapper.css).toHaveBeenNthCalledWith(2, 'min-height', '940px');
    });
  });

  describe('detectBody', () => {
    it('adds the body-small class on narrow screens', () => {
      const { body } = setup({ documentWidth: 500 });

      detectBody();

      expect(body.addClass).toHaveBeenCalledWith('body-small');
      expect(body.removeClass).not.toHaveBeenCalled();
    });

    it('removes the body-small class on wide screens', () => {
      const { body } = setup({ documentWidth: 1024 });

      detectBody();

      expect(body.removeClass).toHaveBeenCalledWith('body-small');
      expect(body.addClass).not.toHaveBeenCalled();
    });
  });

  describe('smoothlyMenu', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    it('fades the side menu in after 200ms when the menu is not mini', () => {
      const { sideMenu } = setup({ bodyClasses: [] });

      smoothlyMenu();
      expect(sideMenu.hide).toHaveBeenCalled();

      jest.advanceTimersByTime(199);
      expect(sideMenu.fadeIn).not.toHaveBeenCalled();

      jest.advanceTimersByTime(1);
      expect(sideMenu.fadeIn).toHaveBeenCalledWith(400);
    });

    it('fades the side menu in after 200ms on small screens', () => {
      const { sideMenu } = setup({ bodyClasses: ['mini-navbar', 'body-small'] });

      smoothlyMenu();
      jest.advanceTimersByTime(200);

      expect(sideMenu.fadeIn).toHaveBeenCalledWith(400);
    });

    it('fades the side menu in after 100ms for a fixed sidebar', () => {
      const { sideMenu } = setup({ bodyClasses: ['mini-navbar', 'fixed-sidebar'] });

      smoothlyMenu();
      jest.advanceTimersByTime(99);
      expect(sideMenu.fadeIn).not.toHaveBeenCalled();

      jest.advanceTimersByTime(1);
      expect(sideMenu.hide).toHaveBeenCalled();
      expect(sideMenu.fadeIn).toHaveBeenCalledWith(400);
    });

    it('resets inline styles when the menu is already in its default state', () => {
      const { sideMenu } = setup({ bodyClasses: ['mini-navbar'] });

      smoothlyMenu();

      expect(sideMenu.removeAttr).toHaveBeenCalledWith('style');
      expect(sideMenu.hide).not.toHaveBeenCalled();
    });
  });
});

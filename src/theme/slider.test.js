import React from 'react';
import ReactDOM from 'react-dom';
import Slider from './slider';

jest.mock('react-responsive-carousel', () => {
  const ReactModule = require('react');
  return {
    Carousel: (props) => ReactModule.createElement(
      'div',
      {
        'data-testid': 'carousel',
        'data-showthumbs': String(props.showThumbs),
        'data-showindicators': String(props.showIndicators),
        'data-showstatus': props.showStatus === undefined ? 'undefined' : String(props.showStatus),
        'data-autoplay': String(props.autoPlay),
        'data-interval': String(props.interval)
      },
      props.children
    )
  };
});

let container;

function renderSlider() {
  container = document.createElement('div');
  ReactDOM.render(<Slider />, container);
  return container;
}

describe('Slider', () => {
  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  it('renders inside a full width column with the 57px top padding', () => {
    renderSlider();
    const column = container.querySelector('.col-12');
    expect(column).not.toBeNull();
    expect(column.style.paddingTop).toBe('57px');
  });

  it('renders three slides', () => {
    renderSlider();
    const images = container.querySelectorAll('img');
    expect(images).toHaveLength(3);
    expect(images[0].getAttribute('alt')).toBe('Slider No. 1');
    expect(images[1].getAttribute('alt')).toBe('Slider No. 2');
    expect(images[2].getAttribute('alt')).toBe('Slider No. 3');
  });

  it('configures the carousel', () => {
    renderSlider();
    const carousel = container.querySelector('[data-testid="carousel"]');
    expect(carousel.getAttribute('data-showthumbs')).toBe('false');
    expect(carousel.getAttribute('data-showindicators')).toBe('true');
    expect(carousel.getAttribute('data-autoplay')).toBe('true');
    expect(carousel.getAttribute('data-interval')).toBe('3000');
  });

  it('does not hide the status on master', () => {
    renderSlider();
    const carousel = container.querySelector('[data-testid="carousel"]');
    expect(carousel.getAttribute('data-showstatus')).toBe('undefined');
  });
});

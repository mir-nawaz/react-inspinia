import React from 'react';
import ReactDOM from 'react-dom';
import Row from './row';
import Column from './column';

let container;

function render(element) {
  container = document.createElement('div');
  ReactDOM.render(element, container);
  return container;
}

describe('layout components', () => {
  afterEach(() => {
    ReactDOM.unmountComponentAtNode(container);
    container.remove();
  });

  describe('Row', () => {
    it('renders a bootstrap row wrapping its children', () => {
      render(<Row><span>child</span></Row>);
      const row = container.querySelector('div.row');
      expect(row).not.toBeNull();
      expect(row.textContent).toBe('child');
    });
  });

  describe('Column', () => {
    it('renders a column with the requested span', () => {
      render(<Column span={12}><span>child</span></Column>);
      const column = container.querySelector('div.col-12');
      expect(column).not.toBeNull();
      expect(column.textContent).toBe('child');
    });

    it('applies the provided style', () => {
      render(<Column span={6} style={{ paddingTop: '57px' }}><span>child</span></Column>);
      const column = container.querySelector('div.col-6');
      expect(column.style.paddingTop).toBe('57px');
    });
  });
});

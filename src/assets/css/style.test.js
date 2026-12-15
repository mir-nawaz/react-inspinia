const fs = require('fs');
const path = require('path');

// eslint-disable-next-line no-sync
const css = fs.readFileSync(path.join(__dirname, 'style.css'), 'utf8');

// Extracts the body of a top-level CSS rule for an exact selector, e.g.
// rule('.active') matches only a line starting with `.active{` or `.active {`
// and returns everything up to the matching closing brace.
function rule(selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = css.match(new RegExp(`^${escaped}\\s*\\{([^}]*)\\}`, 'm'));
  return match ? match[1] : null;
}

describe('landing top-bar styles', () => {
  it('defines the uppercase menu tab typography', () => {
    const body = rule('.menu-tabs');

    expect(body).not.toBeNull();
    expect(body).toMatch(/text-transform:\s*uppercase/);
    expect(body).toMatch(/font-weight:\s*700/);
    expect(body).toMatch(/letter-spacing:\s*1px/);
    expect(body).toMatch(/font-size:\s*14px/);
  });

  it('draws the active menu tab border', () => {
    const body = rule('.active');

    expect(body).not.toBeNull();
    expect(body).toMatch(/border-top:\s*6px solid #1ab394\s*!important/);
  });

  it('shows a not-allowed cursor on disabled buttons', () => {
    const body = rule('button:disabled');

    expect(body).not.toBeNull();
    expect(body).toMatch(/cursor:\s*not-allowed/);
  });

  it('gives the small-body navbar a solid background', () => {
    const body = rule('.body-small .navbar');

    expect(body).not.toBeNull();
    expect(body).toMatch(/background-color:\s*#f3f3f4/);
  });
});

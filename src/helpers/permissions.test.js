import { getTreeMenu, getTreePermission } from './permissions';

const MENU = [
  { id: '1', parent: '0', label: 'Dashboard' },
  { id: '2', parent: '0', label: 'Settings' },
  { id: '3', parent: '2', label: 'Users' },
  { id: '4', parent: '2', label: 'Roles' },
  { id: '5', parent: '3', label: 'Invite' },
  { id: '6', parent: '99', label: 'Orphan' }
];

describe('getTreeMenu', () => {
  it('returns only root items by default', () => {
    const tree = getTreeMenu(MENU);
    expect(tree.map((item) => item.id)).toEqual(['1', '2']);
  });

  it('nests children under their parent', () => {
    const tree = getTreeMenu(MENU);
    const settings = tree.find((item) => item.id === '2');
    expect(settings.tree.map((item) => item.id)).toEqual(['3', '4']);
  });

  it('nests multiple levels deep', () => {
    const tree = getTreeMenu(MENU);
    const settings = tree.find((item) => item.id === '2');
    const users = settings.tree.find((item) => item.id === '3');
    expect(users.tree.map((item) => item.id)).toEqual(['5']);
  });

  it('does not add a tree key when there are no children', () => {
    const tree = getTreeMenu(MENU);
    const dashboard = tree.find((item) => item.id === '1');
    expect(dashboard.tree).toBeUndefined();
  });

  it('starts from a custom parent id', () => {
    const tree = getTreeMenu(MENU, '2');
    expect(tree.map((item) => item.id)).toEqual(['3', '4']);
  });

  it('does not mutate the original menu', () => {
    const original = JSON.parse(JSON.stringify(MENU));
    getTreeMenu(MENU);
    expect(MENU).toEqual(original);
  });

  it('ignores items whose parent does not exist', () => {
    const tree = getTreeMenu(MENU);
    expect(tree.some((item) => item.id === '6')).toBe(false);
  });
});

describe('getTreePermission', () => {
  it('returns root items by default', () => {
    const tree = getTreePermission(MENU);
    expect(tree.map((item) => item.id)).toEqual(['1', '2']);
  });

  it('maps id to key and label to title', () => {
    const tree = getTreePermission(MENU);
    const dashboard = tree.find((item) => item.id === '1');
    expect(dashboard.key).toBe('1');
    expect(dashboard.title).toBe('Dashboard');
  });

  it('nests children and maps their key/title too', () => {
    const tree = getTreePermission(MENU);
    const settings = tree.find((item) => item.id === '2');
    const users = settings.children.find((item) => item.id === '3');
    expect(users.key).toBe('3');
    expect(users.title).toBe('Users');
    expect(users.children.map((item) => item.id)).toEqual(['5']);
  });

  it('does not mutate the original menu', () => {
    const original = JSON.parse(JSON.stringify(MENU));
    getTreePermission(MENU);
    expect(MENU).toEqual(original);
  });
});

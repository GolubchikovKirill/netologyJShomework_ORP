import orderByProps from '../orderByProps';

describe('orderByProps tests', () => {
  test('standard order', () => {
    const obj = { name: 'мечник', health: 10, level: 2, attack: 80, defence: 40 };
    const order = ['name', 'level'];
    expect(orderByProps(obj, order)).toEqual([
      { key: 'name', value: 'мечник' },
      { key: 'level', value: 2 },
      { key: 'attack', value: 80 },
      { key: 'defence', value: 40 },
      { key: 'health', value: 10 }
    ]);
  });

  test('all keys in order argument', () => {
    const obj = { a: 1, b: 2 };
    expect(orderByProps(obj, ['b', 'a'])).toEqual([
      { key: 'b', value: 2 },
      { key: 'a', value: 1 }
    ]);
  });

  test('empty object', () => {
    expect(orderByProps({}, ['name', 'level'])).toEqual([]);
  });

  test('empty order', () => {
    const obj = { zoo: 1, bat: 2, cat: 3 };
    expect(orderByProps(obj, [])).toEqual([
      { key: 'bat', value: 2 },
      { key: 'cat', value: 3 },
      { key: 'zoo', value: 1 }
    ]);
  });

  test('non-existent order key', () => {
    const obj = { x: 10, y: 20 };
    expect(orderByProps(obj, ['z'])).toEqual([
      { key: 'x', value: 10 },
      { key: 'y', value: 20 }
    ]);
  });
});

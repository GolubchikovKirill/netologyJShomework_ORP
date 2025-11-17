import extractSpecials from '../extractSpecials';

describe('extractSpecials tests', () => {
  test('full specials', () => {
    const character = {
      special: [
        {
          id: 8,
          name: 'Двойной выстрел',
          icon: 'http://icon1',
          description: 'Двойной выстрел наносит двойной урон',
        },
        {
          id: 9,
          name: 'Нокаутирующий удар',
          icon: 'http://icon2',
        },
      ],
    };

    expect(extractSpecials(character)).toEqual([
      {
        id: 8,
        name: 'Двойной выстрел',
        icon: 'http://icon1',
        description: 'Двойной выстрел наносит двойной урон',
      },
      {
        id: 9,
        name: 'Нокаутирующий удар',
        icon: 'http://icon2',
        description: 'Описание недоступно',
      },
    ]);
  });

  test('empty specials array', () => {
    expect(extractSpecials({ special: [] })).toEqual([]);
  });

  test('multiple specials with/without description', () => {
    const character = {
      special: [
        { id: 1, name: 'A', icon: 'iconA', description: 'descA' },
        { id: 2, name: 'B', icon: 'iconB' }
      ]
    };
    expect(extractSpecials(character)).toEqual([
      { id: 1, name: 'A', icon: 'iconA', description: 'descA' },
      { id: 2, name: 'B', icon: 'iconB', description: 'Описание недоступно' }
    ]);
  });
});

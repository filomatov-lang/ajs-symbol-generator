import Team from '../app.js';

describe('class Team', () => {
  test('генератор выдаёт персонажей по порядку и корректно завершается', () => {
    const bowman = { name: 'Лучник', type: 'Bowman' };
    const zombie = { name: 'Sergei', type: 'Zombie' };

    const team = new Team(bowman, zombie);
    const gen = team[Symbol.iterator]();

    const results = [gen.next(), gen.next(), gen.next()];

    expect(results).toEqual([
      { done: false, value: bowman },
      { done: false, value: zombie },
      { done: true, value: undefined },
    ]);
  });
});

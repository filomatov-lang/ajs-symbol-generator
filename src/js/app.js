export default class Team {
  constructor(...characters) {
    this.characters = [...characters];
  }

  * [Symbol.iterator]() {
    // eslint-disable-next-line no-restricted-syntax
    for (const character of this.characters) {
      yield character;
    }
  }
}

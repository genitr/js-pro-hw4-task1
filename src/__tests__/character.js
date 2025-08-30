import Character, { getCharacterHealthString } from '../character'

const character = new Character('Rogue')

beforeEach(() => {
  character.health = 100;
});

test('Testing: creation character with class Character', () => {
  expect(character).toEqual({name: 'Rogue', health: 100});
});

test('Testing: getCharacterHealthString function to be return "healthy"', () => {
  character.health = 90;
  expect(getCharacterHealthString(character)).toEqual('healthy')
})

test('Testing: getCharacterHealthString function to be return "wounded"', () => {
  character.health = 50;
  expect(getCharacterHealthString(character)).toEqual('wounded')
})

test('Testing: getCharacterHealthString function to be return "critical"', () => {
  character.health = 10;
  expect(getCharacterHealthString(character)).toEqual('critical')
})

test('Testing: getCharacterHealthString function to be return "dead"', () => {
  character.health = 0;
  expect(getCharacterHealthString(character)).toEqual('dead')
})

test('Testing: getCharacterHealthString function to be return throw "Персонаж не имеет параметр health"', () => {
  expect(getCharacterHealthString({name: 'Mob'})).toEqual('Персонаж не имеет параметр "health"')
})

test('Testing: getCharacterHealthString function to be return throw "Недопустимый тип"', () => {
  expect(() => getCharacterHealthString(10)).toThrow('Недопустимый тип')
})
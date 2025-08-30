export default class Character {
  constructor(name) {
    this.name = name;
    this.health = 100;
  }
}

export function getCharacterHealthString(character) {
  if(typeof character !== 'object') {
    throw new Error('Недопустимый тип')
  }

  if (character.health === undefined) {
    return 'Персонаж не имеет параметр "health"'
  }
  
  if(character.health > 50) {
    return 'healthy'
  } else if(character.health >= 15 & character.health <= 50) {
    return 'wounded'
  } else if(character.health < 15 & character.health > 0) {
    return 'critical'
  } else {
    return 'dead'
  }
}

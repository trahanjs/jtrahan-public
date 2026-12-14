export const FILTER_KEYS = ['species', 'role', 'world', 'theme', 'culture', 'gender']

export const FILTER_LABELS = {
  species: 'Species',
  role: 'Class',
  world: 'World',
  theme: 'Theme',
  culture: 'Culture',
  gender: 'Gender',
}

export const FILTER_OPTIONS = {
  species: ['Aasimar', 'Beastfolk', 'Dragonborn', 'Dwarf', 'Elemental', 'Elf', 'Gnome', 'Goliath', 'Half-Elf', 'Half-Orc', 'Halfling', 'Human', 'Merfolk', 'Tiefling'  /*, 'Elf-Orc', 'Orc'*/],
  role: ['Artificer', 'Barbarian', 'Bard', 'Cleric', 'Druid', 'Fighter', 'Monk', 'Paladin', 'Ranger', 'Rogue', 'Sorcerer', 'Warlock', 'Wizard'],
  world: ['PairHeros', 'SixNation', 'Commanders', 'Dragons', 'ThemeChoice', 'FourColor', 'PairTriplets', 'TenIsles'],
  theme: ['Faith', 'Book', 'Song', 'Storm', 'Wild', 'Forge'],
  culture: ['East Asian', 'South Asian', 'East European', 'West European', 'African', 'Central American'],
  gender: ['Male', 'Female'],
}

export const SPECIES_COMPONENTS = {
  'Half-Elf': ['Elf', 'Human'],
  'Half-Orc': ['Human', 'Orc'],
  //'Elf-Orc': ['Elf', 'Orc'],
}

export const SPECIES_CODE_TO_NAME = {
  AA: 'Aasimar',
  BF: 'Beastfolk',
  DB: 'Dragonborn',
  DW: 'Dwarf',
  EM: 'Elemental',
  EL: 'Elf',
  EO: 'Elf-Orc',
  GN: 'Gnome',
  GO: 'Goliath',
  HE: 'Half-Elf',
  HO: 'Half-Orc',
  HA: 'Halfling',
  HU: 'Human',
  ME: 'Merfolk',
  OR: 'Orc',
  TI: 'Tiefling',
}

export const ROLE_CODE_TO_NAME = {
  AR: 'Artificer',
  BB: 'Barbarian',
  BD: 'Bard',
  CL: 'Cleric',
  DR: 'Druid',
  FI: 'Fighter',
  MO: 'Monk',
  PA: 'Paladin',
  RA: 'Ranger',
  RO: 'Rogue',
  SO: 'Sorcerer',
  WA: 'Warlock',
  WI: 'Wizard',
}

export const CULTURE_CODE_TO_NAME = {
  EA: 'East Asian',
  SA: 'South Asian',
  EE: 'East European',
  WE: 'West European',
  AF: 'African',
  CA: 'Central American',
}

export const GENDER_CODE_TO_NAME = {
  M: 'Male',
  F: 'Female',
}
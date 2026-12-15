import {
  FILTER_KEYS,
  FILTER_OPTIONS,
  SPECIES_CODE_TO_NAME,
  ROLE_CODE_TO_NAME,
  CULTURE_CODE_TO_NAME,
  GENDER_CODE_TO_NAME,
} from './filterConfig'

const THEME_CODE_TO_NAME = {
  W: 'Faith',
  U: 'Book',
  B: 'Song',
  R: 'Storm',
  G: 'Wild',
  C: 'Forge',
}

const THEME_NAME_TO_CODE = Object.fromEntries(
  Object.entries(THEME_CODE_TO_NAME).map(([code, name]) => [name, code]),
)

const THEME_CODE_ORDER = ['W', 'U', 'B', 'R', 'G', 'C']
const THEME_CODE_INDEX = Object.fromEntries(
  THEME_CODE_ORDER.map((code, index) => [code, index]),
)

// Custom color sort order. Reorder these 41 entries however you like.
// Letters can be in any order (e.g. 'UW' or 'WU'); they are normalized below.
export const THEME_COMBO_ORDER = [
  //White dominant
  'W', 'WB', 'GW', 'WBG', 'GUW',
  //Blue dominant
  'U', 'UR', 'WU', 'URW', 'WUB',
  //Black dominant
  'B', 'BG', 'UB', 'BGU', 'UBR',
  //Red dominant
  'R', 'RW', 'BR', 'RWB', 'BRG',
  //Green dominant
  'G', 'GU', 'RG', 'BUR', 'RGW',
  //Colorless dominant
  'C', 'WC', 'UC', 'BC', 'RC', 'GC',
]

// Sorts letters into canonical order so 'UW' and 'WU' are the same combo
function normalizeComboCode(code) {
  return [...new Set(code.toUpperCase())]
    .sort((a, b) => THEME_CODE_INDEX[a] - THEME_CODE_INDEX[b])
    .join('')
}

// combo code -> rank, e.g. THEME_COMBO_RANK['WU'] (keys are normalized)
export const THEME_COMBO_RANK = Object.fromEntries(
  THEME_COMBO_ORDER.map((combo, index) => [normalizeComboCode(combo), index]),
)

// Character theme (array of names like ['Faith', 'Book']) -> combo code ('WU')
export function getThemeComboCode(themeNames) {
  return themeNames.map((name) => THEME_NAME_TO_CODE[name]).join('')
}

function normalizeSpecies(speciesValue, characterName) {
  if (typeof speciesValue !== 'string') {
    throw new Error(
      `[CHARACTERS] Species must be a full name or 2-letter code on "${characterName}".`,
    )
  }

  if (FILTER_OPTIONS.species.includes(speciesValue)) {
    return speciesValue
  }

  const cleanedCode = speciesValue.replace(/[^A-Za-z]/g, '').toUpperCase()
  const mapped = SPECIES_CODE_TO_NAME[cleanedCode]

  if (!mapped) {
    throw new Error(
      `[CHARACTERS] Invalid species value "${speciesValue}" on "${characterName}". Allowed codes: ${Object.keys(SPECIES_CODE_TO_NAME).join(', ')}`,
    )
  }

  return mapped
}

function normalizeRole(roleValue, characterName) {
  if (typeof roleValue !== 'string') {
    throw new Error(
      `[CHARACTERS] Role must be a full name or 2-letter code on "${characterName}".`,
    )
  }

  if (FILTER_OPTIONS.role.includes(roleValue)) {
    return roleValue
  }

  const cleanedCode = roleValue.replace(/[^A-Za-z]/g, '').toUpperCase()
  const mapped = ROLE_CODE_TO_NAME[cleanedCode]

  if (!mapped) {
    throw new Error(
      `[CHARACTERS] Invalid role value "${roleValue}" on "${characterName}". Allowed codes: ${Object.keys(ROLE_CODE_TO_NAME).join(', ')}`,
    )
  }

  return mapped
}

function normalizeCulture(cultureValue, characterName) {
  if (typeof cultureValue !== 'string') {
    throw new Error(
      `[CHARACTERS] Culture must be a full name or 2-letter code on "${characterName}".`,
    )
  }

  if (FILTER_OPTIONS.culture.includes(cultureValue)) {
    return cultureValue
  }

  const cleanedCode = cultureValue.replace(/[^A-Za-z]/g, '').toUpperCase()
  const mapped = CULTURE_CODE_TO_NAME[cleanedCode]

  if (!mapped) {
    throw new Error(
      `[CHARACTERS] Invalid culture value "${cultureValue}" on "${characterName}". Allowed codes: ${Object.keys(CULTURE_CODE_TO_NAME).join(', ')}`,
    )
  }

  return mapped
}

function normalizeGender(genderValue, characterName) {
  if (typeof genderValue !== 'string') {
    throw new Error(
      `[CHARACTERS] Gender must be a full label or code on "${characterName}".`,
    )
  }

  if (FILTER_OPTIONS.gender.includes(genderValue)) {
    return genderValue
  }

  const cleanedCode = genderValue.replace(/[^A-Za-z]/g, '').toUpperCase()
  const mapped = GENDER_CODE_TO_NAME[cleanedCode]

  if (!mapped) {
    throw new Error(
      `[CHARACTERS] Invalid gender value "${genderValue}" on "${characterName}". Allowed codes: ${Object.keys(GENDER_CODE_TO_NAME).join(', ')}`,
    )
  }

  return mapped
}

function normalizeTheme(themeValue, characterName) {
  if (Array.isArray(themeValue)) {
    const uniqueThemes = [...new Set(themeValue)]
    return uniqueThemes.sort(
      (a, b) =>
        THEME_CODE_INDEX[THEME_NAME_TO_CODE[a]] - THEME_CODE_INDEX[THEME_NAME_TO_CODE[b]],
    )
  }

  if (typeof themeValue === 'string') {
    const cleanedCodes = themeValue.replace(/[^A-Za-z]/g, '').toUpperCase()
    if (!cleanedCodes) {
      throw new Error(`[CHARACTERS] Empty theme code on "${characterName}".`)
    }

    const decodedThemes = [...new Set([...cleanedCodes].map((code) => {
      const mapped = THEME_CODE_TO_NAME[code]
      if (!mapped) {
        throw new Error(
          `[CHARACTERS] Invalid theme code "${code}" on "${characterName}". Allowed codes: ${Object.keys(THEME_CODE_TO_NAME).join(', ')}`,
        )
      }
      return mapped
    }))]

    return decodedThemes.sort(
      (a, b) =>
        THEME_CODE_INDEX[THEME_NAME_TO_CODE[a]] - THEME_CODE_INDEX[THEME_NAME_TO_CODE[b]],
    )
  }

  throw new Error(
    `[CHARACTERS] Theme must be an array of names or a code string on "${characterName}".`,
  )
}

const RAW_CHARACTERS = [
  { id: 1, name: 'Ahuatzi', species: 'HU', role: 'DR', world: 'SixNation', theme: 'GU', culture: 'CA', gender: 'M', imageUrl: '/characters/sixnation/ahuatzi.png' },
  { id: 2, name: 'Ameyal', species: 'HU', role: 'CL', world: 'SixNation', theme: 'W', culture: 'CA', gender: 'F', imageUrl: '/characters/sixnation/amayel.png' },
  { id: 3, name: 'Ami', species: 'EL', role: 'RA', world: 'SixNation', theme: 'RG', culture: 'AF', gender: 'F', imageUrl: '/characters/sixnation/ami.png' },
  { id: 4, name: 'Bangaly', species: 'DW', role: 'FI', world: 'SixNation', theme: 'G', culture: 'AF', gender: 'M', imageUrl: '/characters/sixnation/bangaly.png' },
  { id: 5, name: 'Chloe', species: 'HE', role: 'BD', world: 'SixNation', theme: 'B', culture: 'WE', gender: 'F', imageUrl: '/characters/sixnation/chloe.png' },
  { id: 6, name: 'Dhivaran', species: 'HU', role: 'FI', world: 'SixNation', theme: 'WC', culture: 'SA', gender: 'M', imageUrl: '/characters/sixnation/dhivaran.png' },
  { id: 7, name: 'Feraya', species: 'HE', role: 'PA', world: 'SixNation', theme: 'GW', culture: 'SA', gender: 'F', imageUrl: '/characters/sixnation/feraya.png' },
  { id: 8, name: 'Finn', species: 'HU', role: 'AR', world: 'SixNation', theme: 'UC', culture: 'WE', gender: 'M', imageUrl: '/characters/sixnation/finn.png' },
  { id: 9, name: 'Ignac', species: 'DW', role: 'BB', world: 'SixNation', theme: 'R', culture: 'EE', gender: 'M', imageUrl: '/characters/sixnation/ignac.png' },
  { id: 10, name: 'Liliya', species: 'HU', role: 'PA', world: 'SixNation', theme: 'RW', culture: 'EE', gender: 'F', imageUrl: '/characters/sixnation/liliya.png' },
  { id: 11, name: 'Mathilde', species: 'EL', role: 'RO', world: 'SixNation', theme: 'UB', culture: 'WE', gender: 'F', imageUrl: '/characters/sixnation/mathilde.png' },
  { id: 12, name: 'Mei', species: 'HU', role: 'WI', world: 'SixNation', theme: 'U', culture: 'EA', gender: 'F', imageUrl: '/characters/sixnation/mei.png' },
  { id: 13, name: 'Nia', species: 'HU', role: 'MO', world: 'SixNation', theme: 'UR', culture: 'EA', gender: 'F', imageUrl: '/characters/sixnation/nia.png' },
  { id: 14, name: 'Shan', species: 'HO', role: 'FI', world: 'SixNation', theme: 'RC', culture: 'EA', gender: 'M', imageUrl: '/characters/sixnation/shan.png' },
  { id: 15, name: 'Tanish', species: 'HU', role: 'MO', world: 'SixNation', theme: 'C', culture: 'SA', gender: 'M', imageUrl: '/characters/sixnation/tanish.png' },
  { id: 16, name: 'Taren', species: 'HU', role: 'WA', world: 'SixNation', theme: 'BG', culture: 'AF', gender: 'M', imageUrl: '/characters/sixnation/taren.png' },
  { id: 17, name: 'Yara', species: 'TI', role: 'SO', world: 'SixNation', theme: 'GU', culture: 'CA', gender: 'F', imageUrl: '/characters/sixnation/yara.png' },
  { id: 18, name: 'Zden', species: 'HO', role: 'RO', world: 'SixNation', theme: 'RC', culture: 'EE', gender: 'M', imageUrl: '/characters/sixnation/zden.png' },

  { id: 21, name: 'Ruby', species: 'TI', role: 'WI', world: 'SixNation', theme: 'UB', culture: 'WE', gender: 'F', imageUrl: '/characters/sixnation/ruby.png' },
  { id: 22, name: 'Sapphire', species: 'HU', role: 'DR', world: 'SixNation', theme: 'RG', culture: 'AF', gender: 'F', imageUrl: '/characters/sixnation/sapphire.png' },
  { id: 25, name: 'Yosef', species: 'HU', role: 'BD', world: 'SixNation', theme: 'BG', culture: 'AF', gender: 'M', imageUrl: '/characters/sixnation/yosef.png' },

  { id: 26, name: 'Isla (B)', species: 'HU', role: 'AR', world: 'ThemeChoice', theme: 'U', culture: 'WE', gender: 'F', imageUrl: '/characters/themechoice/artificerBook.png' },
  { id: 27, name: 'Isla (Fo)', species: 'HU', role: 'AR', world: 'ThemeChoice', theme: 'C', culture: 'WE', gender: 'F', imageUrl: '/characters/themechoice/artificerForge.png' },
  { id: 28, name: 'Boris (St)', species: 'DW', role: 'BB', world: 'ThemeChoice', theme: 'R', culture: 'EE', gender: 'M', imageUrl: '/characters/themechoice/barbarianStorm.png' },
  { id: 29, name: 'Boris (W)', species: 'DW', role: 'BB', world: 'ThemeChoice', theme: 'G', culture: 'EE', gender: 'M', imageUrl: '/characters/themechoice/barbarianWild.png' },
  { id: 30, name: 'Adowa (B)', species: 'HA', role: 'BD', world: 'ThemeChoice', theme: 'U', culture: 'AF', gender: 'F', imageUrl: '/characters/themechoice/bardBook.png' },
  { id: 31, name: 'Adowa (So)', species: 'HA', role: 'BD', world: 'ThemeChoice', theme: 'B', culture: 'AF', gender: 'F', imageUrl: '/characters/themechoice/bardSong.png' },
  { id: 32, name: 'Adowa (W)', species: 'HA', role: 'BD', world: 'ThemeChoice', theme: 'G', culture: 'AF', gender: 'F', imageUrl: '/characters/themechoice/bardWild.png' },
  { id: 33, name: 'Sorina (Fa)', species: 'TI', role: 'CL', world: 'ThemeChoice', theme: 'W', culture: 'EE', gender: 'F', imageUrl: '/characters/themechoice/clericFaith.png' },
  { id: 34, name: 'Sorina (So)', species: 'TI', role: 'CL', world: 'ThemeChoice', theme: 'B', culture: 'EE', gender: 'F', imageUrl: '/characters/themechoice/clericSong.png' },
  { id: 35, name: 'Kavya (Fa)', species: 'TI', role: 'DR', world: 'ThemeChoice', theme: 'W', culture: 'SA', gender: 'F', imageUrl: '/characters/themechoice/druidFaith.png' },
  { id: 36, name: 'Kavya (St)', species: 'TI', role: 'DR', world: 'ThemeChoice', theme: 'R', culture: 'SA', gender: 'F', imageUrl: '/characters/themechoice/druidStorm.png' },
  { id: 37, name: 'Kavya (W)', species: 'TI', role: 'DR', world: 'ThemeChoice', theme: 'G', culture: 'SA', gender: 'F', imageUrl: '/characters/themechoice/druidWild.png' },
  { id: 38, name: 'Rowena (Fa)', species: 'HO', role: 'FI', world: 'ThemeChoice', theme: 'W', culture: 'WE', gender: 'F', imageUrl: '/characters/themechoice/fighterFaith.png' },
  { id: 39, name: 'Rowena (St)', species: 'HO', role: 'FI', world: 'ThemeChoice', theme: 'R', culture: 'WE', gender: 'F', imageUrl: '/characters/themechoice/fighterStorm.png' },
  { id: 40, name: 'Rowena (Fo)', species: 'HO', role: 'FI', world: 'ThemeChoice', theme: 'C', culture: 'WE', gender: 'F', imageUrl: '/characters/themechoice/fighterForge.png' },
  { id: 41, name: 'Li Wei (B)', species: 'HU', role: 'MO', world: 'ThemeChoice', theme: 'U', culture: 'EA', gender: 'M', imageUrl: '/characters/themechoice/monkBook.png' },
  { id: 42, name: 'Li Wei (Fo)', species: 'HU', role: 'MO', world: 'ThemeChoice', theme: 'C', culture: 'EA', gender: 'M', imageUrl: '/characters/themechoice/monkForge.png' },
  { id: 43, name: 'Li Wei (Fa)', species: 'HU', role: 'MO', world: 'ThemeChoice', theme: 'W', culture: 'EA', gender: 'M', imageUrl: '/characters/themechoice/monkFaith.png' },
  { id: 44, name: 'Edmund (Fa)', species: 'DB', role: 'PA', world: 'ThemeChoice', theme: 'W', culture: 'WE', gender: 'M', imageUrl: '/characters/themechoice/paladinFaith.png' },
  { id: 45, name: 'Edmund (W)', species: 'DB', role: 'PA', world: 'ThemeChoice', theme: 'G', culture: 'WE', gender: 'M', imageUrl: '/characters/themechoice/paladinWild.png' },
  { id: 46, name: 'Kwami (Fo)', species: 'HO', role: 'RA', world: 'ThemeChoice', theme: 'C', culture: 'AF', gender: 'M', imageUrl: '/characters/themechoice/rangerForge.png' },
  { id: 47, name: 'Kwami (W)', species: 'HO', role: 'RA', world: 'ThemeChoice', theme: 'G', culture: 'AF', gender: 'M', imageUrl: '/characters/themechoice/rangerWild.png' },
  { id: 48, name: 'Callum (B)', species: 'HA', role: 'RO', world: 'ThemeChoice', theme: 'U', culture: 'WE', gender: 'M', imageUrl: '/characters/themechoice/rogueBook.png' },
  { id: 49, name: 'Callum (Fo)', species: 'HA', role: 'RO', world: 'ThemeChoice', theme: 'C', culture: 'WE', gender: 'M', imageUrl: '/characters/themechoice/rogueForge.png' },
  { id: 50, name: 'Callum (So)', species: 'HA', role: 'RO', world: 'ThemeChoice', theme: 'B', culture: 'WE', gender: 'M', imageUrl: '/characters/themechoice/rogueSong.png' },
  { id: 51, name: 'Lin (B)', species: 'HU', role: 'SO', world: 'ThemeChoice', theme: 'U', culture: 'EA', gender: 'F', imageUrl: '/characters/themechoice/sorcererBook.png' },
  { id: 52, name: 'Lin (St)', species: 'HU', role: 'SO', world: 'ThemeChoice', theme: 'R', culture: 'EA', gender: 'F', imageUrl: '/characters/themechoice/sorcererStorm.png' },
  { id: 53, name: 'Lin (So)', species: 'HU', role: 'SO', world: 'ThemeChoice', theme: 'B', culture: 'EA', gender: 'F', imageUrl: '/characters/themechoice/sorcererSong.png' },
  { id: 54, name: 'Arjun (So)', species: 'HU', role: 'WA', world: 'ThemeChoice', theme: 'B', culture: 'SA', gender: 'M', imageUrl: '/characters/themechoice/warlockSong.png' },
  { id: 55, name: 'Arjun (St)', species: 'HU', role: 'WA', world: 'ThemeChoice', theme: 'R', culture: 'SA', gender: 'M', imageUrl: '/characters/themechoice/warlockStorm.png' },
  { id: 56, name: 'Reina (B)', species: 'EL', role: 'WI', world: 'ThemeChoice', theme: 'U', culture: 'EA', gender: 'F', imageUrl: '/characters/themechoice/wizardBook.png' },
  { id: 57, name: 'Reina (St)', species: 'EL', role: 'WI', world: 'ThemeChoice', theme: 'R', culture: 'EA', gender: 'F', imageUrl: '/characters/themechoice/wizardStorm.png' },

  //{ id: 58, name: 'Bhavani', species: 'HO', role: 'DR', world: 'PairHeros', theme: 'BG', culture: 'SA', gender: 'F', imageUrl: '/characters/pairheros/bhavani.png' },
  { id: 59, name: 'Drazhul', species: 'DB', role: 'BB',world: 'PairHeros', theme: 'RG', culture: 'EE', gender: 'F', imageUrl: '/characters/pairheros/drazhul.png' },
  //{ id: 60, name: 'Jae-ho', species: 'HU', role: 'SO', world: 'PairHeros', theme: 'UR', culture: 'EA', gender: 'M', imageUrl: '/characters/pairheros/jaeho.png' },
  { id: 61, name: 'Kamel', species: 'HU', role: 'FI', world: 'PairHeros', theme: 'WU', culture: 'AF', gender: 'M', imageUrl: '/characters/pairheros/kamel.png' }, 
  { id: 62, name: 'Lucia', species: 'TI', role: 'CL', world: 'PairHeros', theme: 'WB', culture: 'WE', gender: 'F', imageUrl: '/characters/pairheros/lucia.png' },
  { id: 63, name: 'Nasra', species: 'HU', role: 'BD', world: 'PairHeros', theme: 'RW', culture: 'AF', gender: 'F', imageUrl: '/characters/pairheros/nasra.png' },
  { id: 64, name: 'Ren', species: 'HU', role: 'RO', world: 'PairHeros', theme: 'UB', culture: 'EA', gender: 'M', imageUrl: '/characters/pairheros/ren.png' },

  { id: 65, name: 'Gareth', species: 'HU', role: 'CL', world: 'PairTriplets', theme: 'WBG', culture: 'WE', gender: 'M', imageUrl: '/characters/pairtriplets/abzanCleric.png' },
  { id: 66, name: 'Kojo', species: 'HA', role: 'MO', world: 'PairTriplets', theme: 'WBG', culture: 'AF', gender: 'M', imageUrl: '/characters/pairtriplets/abzanMonk.png' },
  { id: 67, name: 'Yuna', species: 'DB', role: 'PA', world: 'PairTriplets', theme: 'WBG', culture: 'EA', gender: 'F', imageUrl: '/characters/pairtriplets/abzanPaladin.png' },
  { id: 68, name: 'Kaede', species: 'HA', role: 'CL', world: 'PairTriplets', theme: 'WU', culture: 'EA', gender: 'F', imageUrl: '/characters/pairtriplets/azoriusCleric.png' },
  { id: 69, name: 'Kofi', species: 'DB', role: 'FI', world: 'PairTriplets', theme: 'WU', culture: 'AF', gender: 'M', imageUrl: '/characters/pairtriplets/azoriusFighter.png' },
  { id: 70, name: 'Edith', species: 'HU', role: 'WI', world: 'PairTriplets', theme: 'WU', culture: 'WE', gender: 'F', imageUrl: '/characters/pairtriplets/azoriusWizard.png' },
  { id: 71, name: 'Elowen', species: 'HA', role: 'BD', world: 'PairTriplets', theme: 'GWU', culture: 'WE', gender: 'F', imageUrl: '/characters/pairtriplets/bantBard.png' },
  { id: 72, name: 'Reina', species: 'EL', role: 'DR', world: 'PairTriplets', theme: 'GWU', culture: 'EA', gender: 'F', imageUrl: '/characters/pairtriplets/bantDruid.png' },
  { id: 73, name: 'Emiliano', species: 'HU', role: 'RA', world: 'PairTriplets', theme: 'GWU', culture: 'CA', gender: 'M', imageUrl: '/characters/pairtriplets/bantRanger.png' },
  { id: 74, name: 'Dev', species: 'DW', role: 'CL', world: 'PairTriplets', theme: 'RW', culture: 'SA', gender: 'M', imageUrl: '/characters/pairtriplets/borosCleric.png' },
  { id: 75, name: 'Beatrice', species: 'HO', role: 'FI', world: 'PairTriplets', theme: 'RW', culture: 'WE', gender: 'F', imageUrl: '/characters/pairtriplets/borosFighter.png' },
  { id: 76, name: 'Zuzana', species: 'HU', role: 'MO', world: 'PairTriplets', theme: 'RW', culture: 'EE', gender: 'F', imageUrl: '/characters/pairtriplets/borosMonk.png' },
  { id: 77, name: 'Kavya', species: 'HO', role: 'MO', world: 'PairTriplets', theme: 'UB', culture: 'SA', gender: 'F', imageUrl: '/characters/pairtriplets/dimirMonk.png' },
  { id: 78, name: 'Takumi', species: 'HU', role: 'RO', world: 'PairTriplets', theme: 'UB', culture: 'EA', gender: 'M', imageUrl: '/characters/pairtriplets/dimirRogue.png' }, 
  { id: 79, name: 'Esi', species: 'GN', role: 'WI', world: 'PairTriplets', theme: 'UB', culture: 'AF', gender: 'F', imageUrl: '/characters/pairtriplets/dimirWizard.png' }, 
  { id: 80, name: 'Valeria', species: 'HU', role: 'AR', world: 'PairTriplets', theme: 'WUB', culture: 'CA', gender: 'F', imageUrl: '/characters/pairtriplets/esperArtificer.png' },
  { id: 81, name: 'Nana', species: 'DW', role: 'SO', world: 'PairTriplets', theme: 'WUB', culture: 'AF', gender: 'M', imageUrl: '/characters/pairtriplets/esperSorcerer.png' },
  { id: 82, name: 'Satsuki', species: 'EL', role: 'WI', world: 'PairTriplets', theme: 'WUB', culture: 'EA', gender: 'F', imageUrl: '/characters/pairtriplets/esperWizard.png' }, 
  { id: 83, name: 'Veronika', species: 'TI', role: 'DR', world: 'PairTriplets', theme: 'BG', culture: 'EE', gender: 'F', imageUrl: '/characters/pairtriplets/golgariDruid.png' },
  { id: 84, name: 'Daichi', species: 'HO', role: 'RA', world: 'PairTriplets', theme: 'BG', culture: 'EA', gender: 'M', imageUrl: '/characters/pairtriplets/golgariRanger.png' },
  { id: 85, name: 'Ama', species: 'HU', role: 'WA', world: 'PairTriplets', theme: 'BG', culture: 'AF', gender: 'F', imageUrl: '/characters/pairtriplets/golgariWarlock.png' },
  { id: 86, name: 'Arjun', species: 'DW', role: 'AR', world: 'PairTriplets', theme: 'UBR', culture: 'SA', gender: 'M', imageUrl: '/characters/pairtriplets/grixisArtificer.png' },
  { id: 87, name: 'Itzel', species: 'HU', role: 'BD', world: 'PairTriplets', theme: 'UBR', culture: 'CA', gender: 'F', imageUrl: '/characters/pairtriplets/grixisBard.png' },
  { id: 88, name: 'Yaw', species: 'EL', role: 'RO', world: 'PairTriplets', theme: 'UBR', culture: 'AF', gender: 'M', imageUrl: '/characters/pairtriplets/grixisRogue.png' },
  { id: 89, name: 'Akousa', species: 'HU', role: 'BB', world: 'PairTriplets', theme: 'RG', culture: 'AF', gender: 'F', imageUrl: '/characters/pairtriplets/gruulBarbarian.png' },
  { id: 90, name: 'Haruto', species: 'GO', role: 'FI', world: 'PairTriplets', theme: 'RG', culture: 'EA', gender: 'M', imageUrl: '/characters/pairtriplets/gruulFighter.png' },
  { id: 91, name: 'Meera', species: 'HA', role: 'RA', world: 'PairTriplets', theme: 'RG', culture: 'SA', gender: 'F', imageUrl: '/characters/pairtriplets/gruulRanger.png' },
  { id: 92, name: 'Tereza', species: 'DB', role: 'AR', world: 'PairTriplets', theme: 'UR', culture: 'EE', gender: 'F', imageUrl: '/characters/pairtriplets/izzetArtificer.png' },
  { id: 93, name: 'Ananya', species: 'HU', role: 'RO', world: 'PairTriplets', theme: 'UR', culture: 'SA', gender: 'F', imageUrl: '/characters/pairtriplets/izzetRogue.png' },
  { id: 94, name: 'Ignacio', species: 'HU', role: 'WI', world: 'PairTriplets', theme: 'UR', culture: 'CA', gender: 'M', imageUrl: '/characters/pairtriplets/izzetWizard.png' },
  { id: 95, name: 'Rohan', species: 'HU', role: 'FI', world: 'PairTriplets', theme: 'URW', culture: 'SA', gender: 'M', imageUrl: '/characters/pairtriplets/jeskaiFighter.png' },
  { id: 96, name: 'Adwoa', species: 'HU', role: 'PA', world: 'PairTriplets', theme: 'URW', culture: 'AF', gender: 'F', imageUrl: '/characters/pairtriplets/jeskaiPaladin.png' },
  { id: 97, name: 'Lukas', species: 'TI', role: 'WI', world: 'PairTriplets', theme: 'URW', culture: 'EE', gender: 'M', imageUrl: '/characters/pairtriplets/jeskaiWizard.png' },
  { id: 98, name: 'Mateo', species: 'HO', role: 'BB', world: 'PairTriplets', theme: 'BRG', culture: 'CA', gender: 'M', imageUrl: '/characters/pairtriplets/jundBarbarian.png' },
  { id: 99, name: 'Rosalind', species: "DW", role: 'RA', world: 'PairTriplets', theme: 'BRG', culture: 'WE', gender: 'F', imageUrl: '/characters/pairtriplets/jundRanger.png' },
  { id: 100, name: 'Itsuki', species: 'HU', role: 'SO', world: 'PairTriplets', theme: 'BRG', culture: 'EA', gender: 'M', imageUrl: '/characters/pairtriplets/jundSorcerer.png' },
  { id: 101, name: 'Ren', species: 'DB', role: 'BB', world: 'PairTriplets', theme: 'RWB', culture: 'EA', gender: 'M', imageUrl: '/characters/pairtriplets/marduBarbarian.png' },
  { id: 102, name: 'Ximena', species: 'HU', role: 'CL', world: 'PairTriplets', theme: 'RWB', culture: 'CA', gender: 'F', imageUrl: '/characters/pairtriplets/marduCleric.png'},
  { id: 103, name: 'Ondrej', species: 'AA', role: 'SO', world: 'PairTriplets', theme: 'RWB', culture: 'EE', gender: 'M', imageUrl: '/characters/pairtriplets/marduSorcerer.png' },
  { id: 104, name: 'Tereza', species: 'GO', role: 'BB', world: 'PairTriplets', theme: 'RGW', culture: 'EE', gender: 'F', imageUrl: '/characters/pairtriplets/nayaBarbarian.png' },
  { id: 105, name: 'Arjun', species: 'EL', role: 'BD', world: 'PairTriplets', theme: 'RGW', culture: 'SA', gender: 'M', imageUrl: '/characters/pairtriplets/nayaBard.png' },
  { id: 106, name: 'Tristan', species: 'HU', role: 'PA', world: 'PairTriplets', theme: 'RGW', culture: 'WE', gender: 'M', imageUrl: '/characters/pairtriplets/nayaPaladin.png' },
  { id: 107, name: 'Abena', species: 'TI', role: 'CL', world: 'PairTriplets', theme: 'WB', culture: 'AF', gender: 'F', imageUrl: '/characters/pairtriplets/orzhovCleric.png' },
  { id: 108, name: 'Rodrigo', species: 'HU', role: 'PA', world: 'PairTriplets', theme: 'WB', culture: 'CA', gender: 'M', imageUrl: '/characters/pairtriplets/orzhovPaladin.png' },
  { id: 109, name: 'Hikari', species: 'AA', role: 'WA', world: 'PairTriplets', theme: 'WB', culture: 'EA', gender: 'F', imageUrl: '/characters/pairtriplets/orzhovWarlock.png' }, 
  { id: 110, name: 'Klara', species: 'HU', role: 'BD', world: 'PairTriplets', theme: 'BR', culture: 'EE', gender: 'F', imageUrl: '/characters/pairtriplets/rakdosBard.png' },
  { id: 111, name: 'Rowan', species: 'HA', role: 'RO', world: 'PairTriplets', theme: 'BR', culture: 'WE', gender: 'M', imageUrl: '/characters/pairtriplets/rakdosRogue.png' },
  { id: 112, name: 'Vikram', species: 'TI', role: 'WA', world: 'PairTriplets', theme: 'BR', culture: 'SA', gender: 'M', imageUrl: '/characters/pairtriplets/rakdosWarlock.png' }, 
  { id: 113, name: 'Kabir', species: 'HA', role: 'DR', world: 'PairTriplets', theme: 'GW', culture: 'SA', gender: 'M', imageUrl: '/characters/pairtriplets/selesnyaDruid.png' },
  { id: 114, name: 'Citlali', species: 'DW', role: 'FI', world: 'PairTriplets', theme: 'GW', culture: 'CA', gender: 'F', imageUrl: '/characters/pairtriplets/selesnyaFighter.png' },
  { id: 115, name: 'Miroslav', species: 'HU', role: 'PA', world: 'PairTriplets', theme: 'GW', culture: 'EE', gender: 'M', imageUrl: '/characters/pairtriplets/selesnyaPaladin.png' },
  { id: 116, name: 'Edmund', species: 'GN', role: 'AR', world: 'PairTriplets', theme: 'GU', culture: 'WE', gender: 'M', imageUrl: '/characters/pairtriplets/simicArtificer.png' },
  { id: 117, name: 'Diego', species: 'HU', role: 'DR', world: 'PairTriplets', theme: 'GU', culture: 'CA', gender: 'M', imageUrl: '/characters/pairtriplets/simicDruid.png' },
  { id: 118, name: 'Eliska', species: 'EL', role: 'RA', world: 'PairTriplets', theme: 'GU', culture: 'EE', gender: 'F', imageUrl: '/characters/pairtriplets/simicRanger.png' },
  { id: 119, name: 'Nayeli', species: 'DW', role: 'RO', world: 'PairTriplets', theme: 'BGU', culture: 'CA', gender: 'F', imageUrl: '/characters/pairtriplets/sultaiRogue.png' },
  { id: 120, name: 'Evelyn', species: 'HU', role: 'SO', world: 'PairTriplets', theme: 'BGU', culture: 'WE', gender: 'F', imageUrl: '/characters/pairtriplets/sultaiSorcerer.png' },
  { id: 121, name: 'Vaclav', species: 'HU', role: 'WA', world: 'PairTriplets', theme: 'BGU', culture: 'EE', gender: 'M', imageUrl: '/characters/pairtriplets/sultaiWarlock.png' }, 
  { id: 122, name: 'Kwame', species: 'HU', role: 'BD', world: 'PairTriplets', theme: 'GUR', culture: 'AF', gender: 'M', imageUrl: '/characters/pairtriplets/temurBard.png' }, 
  { id: 123, name: 'Alistair', species: 'EL', role: 'MO', world: 'PairTriplets', theme: 'GUR', culture: 'WE', gender: 'M', imageUrl: '/characters/pairtriplets/temurMonk.png' }, 
  { id: 124, name: 'Ishani', species: 'HU', role: 'SO', world: 'PairTriplets', theme: 'GUR', culture: 'SA', gender: 'F', imageUrl: '/characters/pairtriplets/temurSorcerer.png' },

  { id: 125, name: 'Mi-Young', species: 'HU', role: 'SO', world: 'PairHeros', theme: 'UR', culture: 'EA', gender: 'F', imageUrl: '/characters/pairheros/miyoung.png' },
  { id: 126, name: 'Raghav', species: 'HO', role: 'DR', world: 'PairHeros', theme: 'BG', culture: 'SA', gender: 'M', imageUrl: '/characters/pairheros/raghav.png' },

  { id: 127, name: 'Jun-Ho', species: 'HU', role: 'AR', world: 'FourColor', theme: 'UR', culture: 'EA', gender: 'M', imageUrl: '/characters/fourcolor/aurelithArtificer.png' },
  { id: 128, name: 'Elodie', species: 'EL', role: 'CL', world: 'FourColor', theme: 'GW', culture: 'WE', gender: 'F', imageUrl: '/characters/fourcolor/aurelithCleric.png' },
  //{ id: 129, name: 'Batu', species: 'DB', role: 'SO', world: 'FourColor', theme: 'UR', culture: 'EA', gender: 'M', imageUrl: '/characters/fourcolor/batu.png' },
  //{ id: 130, name: 'Cassian', species: 'TI', role: 'BD', world: 'FourColor', theme: 'UR', culture: 'EE', gender: 'M', imageUrl: '/characters/fourcolor/cassian.png' },
  { id: 131, name: 'Torin', species: 'EM', role: 'FI', world: 'FourColor', theme: 'RW', culture: 'EE', gender: 'M', imageUrl: '/characters/fourcolor/cindrathFighter.png' },
  { id: 132, name: 'Celeste', species: 'EM', role: 'WI', world: 'FourColor', theme: 'UB', culture: 'EA', gender: 'F', imageUrl: '/characters/fourcolor/cindrathWizard.png' },
  //{ id: 133, name: 'Dara', species: 'HU', role: 'BB', world: 'FourColor', theme: 'BR', culture: 'EE', gender: 'F', imageUrl: '/characters/fourcolor/dara.png' },
  { id: 134, name: 'Gwyn', species: 'EL', role: 'DR', world: 'FourColor', theme: 'BG', culture: 'WE', gender: 'M', imageUrl: '/characters/fourcolor/eldrenorDruid.png' },
  { id: 135, name: 'Alessandra', species: 'HU', role: 'WI', world: 'FourColor', theme: 'WU', culture: 'WE', gender: 'F', imageUrl: '/characters/fourcolor/eldrenorWizard.png' },
  //{ id: 136, name: 'Elian', species: 'EL', role: 'DR', world: 'FourColor', theme: 'GU', culture: 'WE', gender: 'M', imageUrl: '/characters/fourcolor/elian.png' },
  //{ id: 137, name: 'Kesh', species: 'HO', role: 'RO', world: 'FourColor', theme: 'BG', culture: 'SA', gender: 'M', imageUrl: '/characters/fourcolor/kesh.png' },
  { id: 138, name: 'Abena', species: 'HE', role: 'CL', world: 'FourColor', theme: 'WB', culture: 'AF', gender: 'F', imageUrl: '/characters/fourcolor/kharadunCleric.png' },
  { id: 139, name: 'Samba', species: 'HO', role: 'RA', world: 'FourColor', theme: 'RG', culture: 'AF', gender: 'M', imageUrl: '/characters/fourcolor/kharadunRanger.png' },
  //{ id: 140, name: 'Mara', species: 'DW', role: 'RA', world: 'FourColor', theme: 'BG', culture: 'WE', gender: 'F', imageUrl: '/characters/fourcolor/mara.png' },
  //{ id: 141, name: 'Mei', species: 'HU', role: 'MO', world: 'FourColor', theme: 'RW', culture: 'EA', gender: 'F', imageUrl: '/characters/fourcolor/mei.png' },
  //{ id: 142, name: 'Oren', species: 'DW', role: 'FI', world: 'FourColor', theme: 'WB', culture: 'EE', gender: 'M', imageUrl: '/characters/fourcolor/oren.png' },
  //{ id: 143, name: 'Ren', species: 'HU', role: 'WI', world: 'FourColor', theme: 'WU', culture: 'EA', gender: 'F', imageUrl: '/characters/fourcolor/ren.png' },
  //{ id: 144, name: 'Samira', species: 'HU', role: 'CL', world: 'FourColor', theme: 'GW', culture: 'SA', gender: 'F', imageUrl: '/characters/fourcolor/samira.png' },
  //{ id: 145, name: 'Sarnai', species: 'HU', role: 'RA', world: 'FourColor', theme: 'RG', culture: 'EA', gender: 'M', imageUrl: '/characters/fourcolor/sarnai.png' },
  //{ id: 146, name: 'Seraphine', species: 'HU', role: 'PA', world: 'FourColor', theme: 'WB', culture: 'WE', gender: 'F', imageUrl: '/characters/fourcolor/seraphine.png' },
  //{ id: 147, name: 'Talia', species: 'HU', role: 'FI', world: 'FourColor', theme: 'RW', culture: 'EE', gender: 'F', imageUrl: '/characters/fourcolor/talia.png' },
  //{ id: 148, name: 'Taren', species: 'HU', role: 'DR', world: 'FourColor', theme: 'GU', culture: 'WE', gender: 'M', imageUrl: '/characters/fourcolor/taren.png' },
  { id: 149, name: 'Ragnar', species: 'DB', role: 'BB', world: 'FourColor', theme: 'BR', culture: 'WE', gender: 'M', imageUrl: '/characters/fourcolor/varkhassaBarbarian.png' },
  { id: 150, name: 'Niamh', species: 'DB', role: 'DR', world: 'FourColor', theme: 'GU', culture: 'WE', gender: 'F', imageUrl: '/characters/fourcolor/varkhassaDruid.png' },
  //{ id: 151, name: 'Veyra', species: 'EL', role: 'WA', world: 'FourColor', theme: 'UB', culture: 'WE', gender: 'F', imageUrl: '/characters/fourcolor/veyra.png' },

  { id: 152, name: 'Drakon', species: 'DB', role: 'PA', world: 'Dragons', theme: 'B', culture: 'EE', gender: 'M', imageUrl: '/characters/dragons/black.png' },
  { id: 153, name: 'Sylaris', species: 'DB', role: 'SO', world: 'Dragons', theme: 'U', culture: 'SA', gender: 'F', imageUrl: '/characters/dragons/blue.png' },
  { id: 154, name: 'Talyren', species: 'DB', role: 'WA', world: 'Dragons', theme: 'UR', culture: 'EE', gender: 'M', imageUrl: '/characters/dragons/bronze.png' },
  { id: 155, name: 'Seralyth', species: 'DB', role: 'BD', world: 'Dragons', theme: 'R', culture: 'EE', gender: 'F', imageUrl: '/characters/dragons/copper.png' },
  { id: 156, name: 'Saryn', species: 'DB', role: 'MO', world: 'Dragons', theme: 'W', culture: 'EA', gender: 'M', imageUrl: '/characters/dragons/gold.png' },
  { id: 157, name: 'Veshra', species: 'DB', role: 'RO', world: 'Dragons', theme: 'BG', culture: 'SA', gender: 'F', imageUrl: '/characters/dragons/green.png' },
  { id: 158, name: 'Rorik', species: 'DB', role: 'PA', world: 'Dragons', theme: 'RW', culture: 'WE', gender: 'M', imageUrl: '/characters/dragons/red.png' },
  { id: 159, name: 'Valen', species: 'DB', role: 'FI', world: 'Dragons', theme: 'WU', culture: 'WE', gender: 'M', imageUrl: '/characters/dragons/silver.png' },
  { id: 160, name: 'Kaelor', species: 'DB', role: 'BB', world: 'Dragons', theme: 'RW', culture: 'WE', gender: 'M', imageUrl: '/characters/dragons/white.png' },

  //{ id: 161, name: 'Nerina', species: 'EM', role: 'CL', world: 'Trajan', theme: 'WU', culture: 'WE', gender: 'F', imageUrl: '/characters/trajan/nerina.png' },

  { id: 162, name: 'Alela', species: 'EL', role: 'WA', world: 'Commanders', theme: 'UB', culture: 'WE', gender: 'F', imageUrl: '/characters/commanders/alela2.png' },
  { id: 163, name: 'Axonil', species: 'GO', role: 'SO', world: 'Commanders', theme: 'R', culture: 'CA', gender: 'M', imageUrl: '/characters/commanders/axonil2.png' },
  { id: 164, name: 'Bello', species: 'BF', role: 'BD', world: 'Commanders', theme: 'RG', culture: 'WE', gender: 'M', imageUrl: '/characters/commanders/bello2.png' },
  { id: 165, name: 'Betor', species: 'DB', role: 'CL', world: 'Commanders', theme: 'WBG', culture: 'SA', gender: 'F', imageUrl: '/characters/commanders/betor2.png' },
  { id: 166, name: 'Greasefang', species: 'BF', role: 'AR', world: 'Commanders', theme: 'WB', culture: 'EA', gender: 'F', imageUrl: '/characters/commanders/greasefang2.png' },
  { id: 167, name: 'Hakbal', species: 'ME', role: 'RA', world: 'Commanders', theme: 'GU', culture: 'CA', gender: 'M', imageUrl: '/characters/commanders/hakbal2.png' },
  { id: 168, name: 'Isshin', species: 'HO', role: 'FI', world: 'Commanders', theme: 'RWB', culture: 'EA', gender: 'M', imageUrl: '/characters/commanders/isshin2.png' },
  { id: 169, name: 'Korvold', species: 'DB', role: 'WA', world: 'Commanders', theme: 'BRG', culture: 'WE', gender: 'M', imageUrl: '/characters/commanders/korvold2.png' },
  { id: 170, name: 'Lathril', species: 'EL', role: 'RO', world: 'Commanders', theme: 'BG', culture: 'WE', gender: 'F', imageUrl: '/characters/commanders/lathril2.png' },
  { id: 171, name: 'Millicent', species: 'AA', role: 'CL', world: 'Commanders', theme: 'WU', culture: 'EE', gender: 'F', imageUrl: '/characters/commanders/millicent2.png' },
  { id: 172, name: 'Nahiri', species: 'HU', role: 'FI', world: 'Commanders', theme: 'RW', culture: 'WE', gender: 'F', imageUrl: '/characters/commanders/nahiri2.png' },
  { id: 173, name: 'Satoru', species: 'HU', role: 'RO', world: 'Commanders', theme: 'UB', culture: 'EA', gender: 'M', imageUrl: '/characters/commanders/satoru2.png' },
  { id: 174, name: 'Stella', species: 'HU', role: 'SO', world: 'Commanders', theme: 'UR', culture: 'EA', gender: 'F', imageUrl: '/characters/commanders/stella2.png' },
  { id: 175, name: 'Teval', species: 'DB', role: 'DR', world: 'Commanders', theme: 'BGU', culture: 'SA', gender: 'M', imageUrl: '/characters/commanders/teval2.png' },
  { id: 176, name: 'Ureni', species: 'DB', role: 'BB', world: 'Commanders', theme: 'GUR', culture: 'EA', gender: 'F', imageUrl: '/characters/commanders/ureni2.png' },

  { id: 177, name: 'Anjali', species: 'HO', role: 'RA', world: 'TenIsles', theme: 'BG', culture: 'SA', gender: 'F', imageUrl: '/characters/tenisles/bg-anjali.png' },
  { id: 178, name: 'Altantsetseg', species: 'HO', role: 'DR', world: 'TenIsles', theme: 'BG', culture: 'EA', gender: 'F', imageUrl: '/characters/tenisles/bg-atlant.png' },
  { id: 179, name: 'Balam', species: 'DB', role: 'WA', world: 'TenIsles', theme: 'BG', culture: 'CA', gender: 'M', imageUrl: '/characters/tenisles/bg-balam.png' },
  { id: 180, name: 'Arslan', species: 'DB', role: 'BB', world: 'TenIsles', theme: 'BR', culture: 'EA', gender: 'M', imageUrl: '/characters/tenisles/br-arslan.png' },
  { id: 181, name: 'Malik', species: 'HO', role: 'RO', world: 'TenIsles', theme: 'BR', culture: 'AF', gender: 'M', imageUrl: '/characters/tenisles/br-malik.png' },
  { id: 182, name: 'Mariama', species: 'HO', role: 'SO', world: 'TenIsles', theme: 'BR', culture: 'AF', gender: 'F', imageUrl: '/characters/tenisles/br-mariama.png' },
  { id: 183, name: 'Killa', species: 'EL', role: 'DR', world: 'TenIsles', theme: 'GU', culture: 'CA', gender: 'F', imageUrl: '/characters/tenisles/gu-killa.png' },
  { id: 184, name: 'Sopheak', species: 'DB', role: 'AR', world: 'TenIsles', theme: 'GU', culture: 'SA', gender: 'F', imageUrl: '/characters/tenisles/gu-sopheak.png' },
  { id: 185, name: 'Tran', species: 'EL', role: 'WI', world: 'TenIsles', theme: 'GU', culture: 'EA', gender: 'M', imageUrl: '/characters/tenisles/gu-tran.png' }, 
  { id: 186, name: 'Dawit', species: 'BF', role: 'CL', world: 'TenIsles', theme: 'GW', culture: 'AF', gender: 'M', imageUrl: '/characters/tenisles/gw-dawit.png' },
  { id: 187, name: 'Kofi', species: 'HA', role: 'DR', world: 'TenIsles', theme: 'GW', culture: 'AF', gender: 'M', imageUrl: '/characters/tenisles/gw-kofi.png' },
  { id: 188, name: 'Lin', species: 'DW', role: 'PA', world: 'TenIsles', theme: 'GW', culture: 'EA', gender: 'F', imageUrl: '/characters/tenisles/gw-lin.png' },
  { id: 189, name: 'Baraka', species: 'DW', role: 'BB', world: 'TenIsles', theme: 'RG', culture: 'AF', gender: 'M', imageUrl: '/characters/tenisles/rg-baraka.png' },
  { id: 190, name: 'Moana', species: 'HU', role: 'BD', world: 'TenIsles', theme: 'RG', culture: 'EA', gender: 'F', imageUrl: '/characters/tenisles/rg-moana.png' },
  { id: 191, name: 'Nia', species: 'HU', role: 'RA', world: 'TenIsles', theme: 'RG', culture: 'AF', gender: 'F', imageUrl: '/characters/tenisles/rg-nia.png' },
  { id: 192, name: 'Bjorn', species: 'DW', role: 'FI', world: 'TenIsles', theme: 'RW', culture: 'WE', gender: 'M', imageUrl: '/characters/tenisles/rw-bjorn.png' },
  { id: 193, name: 'Haruto', species: 'DB', role: 'MO', world: 'TenIsles', theme: 'RW', culture: 'EA', gender: 'M', imageUrl: '/characters/tenisles/rw-haruto.png' },
  { id: 194, name: 'Xochitl', species: 'AA', role: 'CL', world: 'TenIsles', theme: 'RW', culture: 'CA', gender: 'F', imageUrl: '/characters/tenisles/rw-xochitl.png' },
  { id: 195, name: 'Abena', species: 'GN', role: 'WA', world: 'TenIsles', theme: 'UB', culture: 'AF', gender: 'F', imageUrl: '/characters/tenisles/ub-abena.png' },
  { id: 196, name: 'Darius', species: 'GN', role: 'WI', world: 'TenIsles', theme: 'UB', culture: 'SA', gender: 'M', imageUrl: '/characters/tenisles/ub-darius.png' },
  { id: 197, name: 'Thalassa', species: 'ME', role: 'RO', world: 'TenIsles', theme: 'UB', culture: 'EE', gender: 'F', imageUrl: '/characters/tenisles/ub-thalassa.png' },
  { id: 198, name: 'Ines', species: 'TI', role: 'BD', world: 'TenIsles', theme: 'UR', culture: 'CA', gender: 'F', imageUrl: '/characters/tenisles/ur-ines.png' },
  { id: 199, name: 'Timur', species: 'DB', role: 'SO', world: 'TenIsles', theme: 'UR', culture: 'EA', gender: 'M', imageUrl: '/characters/tenisles/ur-timur.png' },
  { id: 200, name: 'Zhang', species: 'EL', role: 'AR', world: 'TenIsles', theme: 'UR', culture: 'EA', gender: 'M', imageUrl: '/characters/tenisles/ur-zhang.png' },
  { id: 201, name: 'Aissata', species: 'HU', role: 'CL', world: 'TenIsles', theme: 'WB', culture: 'AF', gender: 'F', imageUrl: '/characters/tenisles/wb-aissata.png' },
  { id: 202, name: 'Ardeshir', species: 'EL', role: 'FI', world: 'TenIsles', theme: 'WB', culture: 'SA', gender: 'M', imageUrl: '/characters/tenisles/wb-ardeshir.png' },
  { id: 203, name: 'Theodora', species: 'TI', role: 'PA', world: 'TenIsles', theme: 'WB', culture: 'EE', gender: 'F', imageUrl: '/characters/tenisles/wb-theodora.png' }, 
  { id: 204, name: 'Akiko', species: 'HU', role: 'MO', world: 'TenIsles', theme: 'WU', culture: 'EA', gender: 'F', imageUrl: '/characters/tenisles/wu-akiko.png' },
  { id: 205, name: 'Caterina', species: 'HU', role: 'AR', world: 'TenIsles', theme: 'WU', culture: 'WE', gender: 'F', imageUrl: '/characters/tenisles/wu-caterina.png' },
  { id: 206, name: 'Seo', species: 'HU', role: 'WI', world: 'TenIsles', theme: 'WU', culture: 'EA', gender: 'F', imageUrl: '/characters/tenisles/wu-seo.png' }
]

export const CHARACTERS = RAW_CHARACTERS.map((character) => ({
  ...character,
  species: normalizeSpecies(character.species, character.name),
  role: normalizeRole(character.role, character.name),
  theme: normalizeTheme(character.theme, character.name),
  culture: normalizeCulture(character.culture, character.name),
  gender: normalizeGender(character.gender, character.name),
}))

function validateCharactersData(characters) {
  for (const character of characters) {
    for (const key of FILTER_KEYS) {
      const value = character[key]
      const allowedValues = FILTER_OPTIONS[key]

      if (Array.isArray(value)) {
        for (const v of value) {
          if (!allowedValues.includes(v)) {
            throw new Error(
              `[CHARACTERS] Invalid ${key} value "${v}" on "${character.name}". Allowed values: ${allowedValues.join(', ')}`,
            )
          }
        }
      } else {
        if (!allowedValues.includes(value)) {
          throw new Error(
            `[CHARACTERS] Invalid ${key} value "${value}" on "${character.name}". Allowed values: ${allowedValues.join(', ')}`,
          )
        }
      }
    }
  }
}

validateCharactersData(CHARACTERS)
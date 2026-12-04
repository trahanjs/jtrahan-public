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
  { id: 1, name: 'Ahuatzi', species: 'HU', role: 'DR', world: 'Avara', theme: 'UG', culture: 'CA', gender: 'M', imageUrl: '/characters/avara/ahuatzi.png' },
  { id: 2, name: 'Ameyal', species: 'HU', role: 'CL', world: 'Avara', theme: 'W', culture: 'CA', gender: 'F', imageUrl: '/characters/avara/amayel.png' },
  { id: 3, name: 'Ami', species: 'EL', role: 'RA', world: 'Avara', theme: 'RG', culture: 'AF', gender: 'F', imageUrl: '/characters/avara/ami.png' },
  { id: 4, name: 'Bangaly', species: 'DW', role: 'FI', world: 'Avara', theme: 'G', culture: 'AF', gender: 'M', imageUrl: '/characters/avara/bangaly.png' },
  { id: 5, name: 'Chloe', species: 'HE', role: 'BD', world: 'Avara', theme: 'B', culture: 'WE', gender: 'F', imageUrl: '/characters/avara/chloe.png' },
  { id: 6, name: 'Dhivaran', species: 'HU', role: 'FI', world: 'Avara', theme: 'WC', culture: 'SA', gender: 'M', imageUrl: '/characters/avara/dhivaran.png' },
  { id: 7, name: 'Feraya', species: 'HE', role: 'PA', world: 'Avara', theme: 'WG', culture: 'SA', gender: 'F', imageUrl: '/characters/avara/feraya.png' },
  { id: 8, name: 'Finn', species: 'HU', role: 'AR', world: 'Avara', theme: 'UC', culture: 'WE', gender: 'M', imageUrl: '/characters/avara/finn.png' },
  { id: 9, name: 'Ignac', species: 'DW', role: 'BB', world: 'Avara', theme: 'R', culture: 'EE', gender: 'M', imageUrl: '/characters/avara/ignac.png' },
  { id: 10, name: 'Liliya', species: 'HU', role: 'PA', world: 'Avara', theme: 'RW', culture: 'EE', gender: 'F', imageUrl: '/characters/avara/liliya.png' },
  { id: 11, name: 'Mathilde', species: 'EL', role: 'RO', world: 'Avara', theme: 'UB', culture: 'WE', gender: 'F', imageUrl: '/characters/avara/mathilde.png' },
  { id: 12, name: 'Mei', species: 'HU', role: 'WI', world: 'Avara', theme: 'U', culture: 'EA', gender: 'F', imageUrl: '/characters/avara/mei.png' },
  { id: 13, name: 'Nia', species: 'HU', role: 'MO', world: 'Avara', theme: 'UR', culture: 'EA', gender: 'F', imageUrl: '/characters/avara/nia.png' },
  { id: 14, name: 'Shan', species: 'HO', role: 'FI', world: 'Avara', theme: 'RC', culture: 'EA', gender: 'M', imageUrl: '/characters/avara/shan.png' },
  { id: 15, name: 'Tanish', species: 'HU', role: 'MO', world: 'Avara', theme: 'C', culture: 'SA', gender: 'M', imageUrl: '/characters/avara/tanish.png' },
  { id: 16, name: 'Taren', species: 'HU', role: 'WA', world: 'Avara', theme: 'BG', culture: 'AF', gender: 'M', imageUrl: '/characters/avara/taren.png' },
  { id: 17, name: 'Yara', species: 'TI', role: 'SO', world: 'Avara', theme: 'GU', culture: 'CA', gender: 'F', imageUrl: '/characters/avara/yara.png' },
  { id: 18, name: 'Zden', species: 'HO', role: 'RO', world: 'Avara', theme: 'RC', culture: 'EE', gender: 'M', imageUrl: '/characters/avara/zden.png' },

  //{ id: 19, name: 'Betor', species: 'DB', role: 'CL', world: 'Trajan', theme: 'WBG', culture: 'SA', gender: 'F', imageUrl: '/characters/trajan/betor.png' },
  //{ id: 20, name: 'Korvold', species: 'DB', role: 'WA', world: 'Trajan', theme: 'BGC', culture: 'WE', gender: 'M', imageUrl: '/characters/trajan/korvold.png' },
  { id: 21, name: 'Ruby', species: 'TI', role: 'WI', world: 'Trajan', theme: 'UB', culture: 'WE', gender: 'F', imageUrl: '/characters/trajan/ruby.png' },
  { id: 22, name: 'Sapphire', species: 'HU', role: 'DR', world: 'Trajan', theme: 'RG', culture: 'AF', gender: 'F', imageUrl: '/characters/trajan/sapphire.png' },
  //{ id: 23, name: 'Teval', species: 'DB', role: 'DR', world: 'Trajan', theme: 'BGU', culture: 'AF', gender: 'M', imageUrl: '/characters/trajan/teval.png' },
  //{ id: 24, name: 'Ureni', species: 'DB', role: 'BB', world: 'Trajan', theme: 'GUR', culture: 'EA', gender: 'F', imageUrl: '/characters/trajan/ureni.png' },
  { id: 25, name: 'Yosef', species: 'HU', role: 'BD', world: 'Trajan', theme: 'BG', culture: 'AF', gender: 'M', imageUrl: '/characters/trajan/yosef.png' },

  { id: 26, name: 'Isla Book', species: 'HU', role: 'AR', world: 'Eidara', theme: 'U', culture: 'WE', gender: 'F', imageUrl: '/characters/eidara/artificerBook.png' },
  { id: 27, name: 'Isla Forge', species: 'HU', role: 'AR', world: 'Eidara', theme: 'C', culture: 'WE', gender: 'F', imageUrl: '/characters/eidara/artificerForge.png' },
  { id: 28, name: 'Boris Storm', species: 'DW', role: 'BB', world: 'Eidara', theme: 'R', culture: 'EE', gender: 'M', imageUrl: '/characters/eidara/barbarianStorm.png' },
  { id: 29, name: 'Boris Wild', species: 'DW', role: 'BB', world: 'Eidara', theme: 'G', culture: 'EE', gender: 'M', imageUrl: '/characters/eidara/barbarianWild.png' },
  { id: 30, name: 'Adowa Book', species: 'HA', role: 'BD', world: 'Eidara', theme: 'U', culture: 'AF', gender: 'F', imageUrl: '/characters/eidara/bardBook.png' },
  { id: 31, name: 'Adowa Song', species: 'HA', role: 'BD', world: 'Eidara', theme: 'B', culture: 'AF', gender: 'F', imageUrl: '/characters/eidara/bardSong.png' },
  { id: 32, name: 'Adowa Wild', species: 'HA', role: 'BD', world: 'Eidara', theme: 'G', culture: 'AF', gender: 'F', imageUrl: '/characters/eidara/bardWild.png' },
  { id: 33, name: 'Sorina Faith', species: 'TI', role: 'CL', world: 'Eidara', theme: 'W', culture: 'EE', gender: 'F', imageUrl: '/characters/eidara/clericFaith.png' },
  { id: 34, name: 'Sorina Song', species: 'TI', role: 'CL', world: 'Eidara', theme: 'B', culture: 'EE', gender: 'F', imageUrl: '/characters/eidara/clericSong.png' },
  { id: 35, name: 'Kavya Faith', species: 'TI', role: 'DR', world: 'Eidara', theme: 'W', culture: 'SA', gender: 'F', imageUrl: '/characters/eidara/druidFaith.png' },
  { id: 36, name: 'Kavya Storm', species: 'TI', role: 'DR', world: 'Eidara', theme: 'R', culture: 'SA', gender: 'F', imageUrl: '/characters/eidara/druidStorm.png' },
  { id: 37, name: 'Kavya Wild', species: 'TI', role: 'DR', world: 'Eidara', theme: 'G', culture: 'SA', gender: 'F', imageUrl: '/characters/eidara/druidWild.png' },
  { id: 38, name: 'Rowena Faith', species: 'EO', role: 'FI', world: 'Eidara', theme: 'W', culture: 'WE', gender: 'F', imageUrl: '/characters/eidara/fighterFaith.png' },
  { id: 39, name: 'Rowena Storm', species: 'EO', role: 'FI', world: 'Eidara', theme: 'R', culture: 'WE', gender: 'F', imageUrl: '/characters/eidara/fighterStorm.png' },
  { id: 40, name: 'Rowena Forge', species: 'EO', role: 'FI', world: 'Eidara', theme: 'C', culture: 'WE', gender: 'F', imageUrl: '/characters/eidara/fighterForge.png' },
  { id: 41, name: 'Li Wei Book', species: 'HU', role: 'MO', world: 'Eidara', theme: 'U', culture: 'EA', gender: 'M', imageUrl: '/characters/eidara/monkBook.png' },
  { id: 42, name: 'Li Wei Forge', species: 'HU', role: 'MO', world: 'Eidara', theme: 'C', culture: 'EA', gender: 'M', imageUrl: '/characters/eidara/monkForge.png' },
  { id: 43, name: 'Li Wei Faith', species: 'HU', role: 'MO', world: 'Eidara', theme: 'W', culture: 'EA', gender: 'M', imageUrl: '/characters/eidara/monkFaith.png' },
  { id: 44, name: 'Edmund Faith', species: 'DB', role: 'PA', world: 'Eidara', theme: 'W', culture: 'WE', gender: 'M', imageUrl: '/characters/eidara/paladinFaith.png' },
  { id: 45, name: 'Edmund Wild', species: 'DB', role: 'PA', world: 'Eidara', theme: 'G', culture: 'WE', gender: 'M', imageUrl: '/characters/eidara/paladinWild.png' },
  { id: 46, name: 'Kwami Forge', species: 'EO', role: 'RA', world: 'Eidara', theme: 'C', culture: 'AF', gender: 'M', imageUrl: '/characters/eidara/rangerForge.png' },
  { id: 47, name: 'Kwami Wild', species: 'EO', role: 'RA', world: 'Eidara', theme: 'G', culture: 'AF', gender: 'M', imageUrl: '/characters/eidara/rangerWild.png' },
  { id: 48, name: 'Callum Book', species: 'HA', role: 'RO', world: 'Eidara', theme: 'U', culture: 'WE', gender: 'M', imageUrl: '/characters/eidara/rogueBook.png' },
  { id: 49, name: 'Callum Forge', species: 'HA', role: 'RO', world: 'Eidara', theme: 'C', culture: 'WE', gender: 'M', imageUrl: '/characters/eidara/rogueForge.png' },
  { id: 50, name: 'Callum Song', species: 'HA', role: 'RO', world: 'Eidara', theme: 'B', culture: 'WE', gender: 'M', imageUrl: '/characters/eidara/rogueSong.png' },
  { id: 51, name: 'Lin Book', species: 'HU', role: 'SO', world: 'Eidara', theme: 'U', culture: 'EA', gender: 'F', imageUrl: '/characters/eidara/sorcererBook.png' },
  { id: 52, name: 'Lin Storm', species: 'HU', role: 'SO', world: 'Eidara', theme: 'R', culture: 'EA', gender: 'F', imageUrl: '/characters/eidara/sorcererStorm.png' },
  { id: 53, name: 'Lin Song', species: 'HU', role: 'SO', world: 'Eidara', theme: 'B', culture: 'EA', gender: 'F', imageUrl: '/characters/eidara/sorcererSong.png' },
  { id: 54, name: 'Arjun Song', species: 'HU', role: 'WA', world: 'Eidara', theme: 'B', culture: 'SA', gender: 'M', imageUrl: '/characters/eidara/warlockSong.png' },
  { id: 55, name: 'Arjun Storm', species: 'HU', role: 'WA', world: 'Eidara', theme: 'R', culture: 'SA', gender: 'M', imageUrl: '/characters/eidara/warlockStorm.png' },
  { id: 56, name: 'Reina Book', species: 'EL', role: 'WI', world: 'Eidara', theme: 'U', culture: 'EA', gender: 'F', imageUrl: '/characters/eidara/wizardBook.png' },
  { id: 57, name: 'Reina Storm', species: 'EL', role: 'WI', world: 'Eidara', theme: 'R', culture: 'EA', gender: 'F', imageUrl: '/characters/eidara/wizardStorm.png' },

  //{ id: 58, name: 'Bhavani', species: 'EO', role: 'DR', world: 'Aethryn', theme: 'BG', culture: 'SA', gender: 'F', imageUrl: '/characters/aethryn/bhavani.png' },
  { id: 59, name: 'Drazhul', species: 'DB', role: 'BB',world: 'Aethryn', theme: 'RG', culture: 'EE', gender: 'F', imageUrl: '/characters/aethryn/drazhul.png' },
  //{ id: 60, name: 'Jae-ho', species: 'HU', role: 'SO', world: 'Aethryn', theme: 'UR', culture: 'EA', gender: 'M', imageUrl: '/characters/aethryn/jaeho.png' },
  { id: 61, name: 'Kamel', species: 'HU', role: 'FI', world: 'Aethryn', theme: 'WU', culture: 'AF', gender: 'M', imageUrl: '/characters/aethryn/kamel.png' }, 
  { id: 62, name: 'Lucia', species: 'TI', role: 'CL', world: 'Aethryn', theme: 'WB', culture: 'WE', gender: 'F', imageUrl: '/characters/aethryn/lucia.png' },
  { id: 63, name: 'Nasra', species: 'HU', role: 'BD', world: 'Aethryn', theme: 'RW', culture: 'AF', gender: 'F', imageUrl: '/characters/aethryn/nasra.png' },
  { id: 64, name: 'Ren', species: 'HU', role: 'RO', world: 'Aethryn', theme: 'UB', culture: 'EA', gender: 'M', imageUrl: '/characters/aethryn/ren.png' },

  { id: 65, name: 'Gareth', species: 'HU', role: 'CL', world: 'Prismara', theme: 'WBG', culture: 'WE', gender: 'M', imageUrl: '/characters/prismara/abzanCleric.png' },
  { id: 66, name: 'Kojo', species: 'HA', role: 'MO', world: 'Prismara', theme: 'WBG', culture: 'AF', gender: 'M', imageUrl: '/characters/prismara/abzanMonk.png' },
  { id: 67, name: 'Yuna', species: 'DB', role: 'PA', world: 'Prismara', theme: 'WBG', culture: 'EA', gender: 'F', imageUrl: '/characters/prismara/abzanPaladin.png' },
  { id: 68, name: 'Kaede', species: 'HA', role: 'CL', world: 'Prismara', theme: 'WU', culture: 'EA', gender: 'F', imageUrl: '/characters/prismara/azoriusCleric.png' },
  { id: 69, name: 'Kofi', species: 'DB', role: 'FI', world: 'Prismara', theme: 'WU', culture: 'AF', gender: 'M', imageUrl: '/characters/prismara/azoriusFighter.png' },
  { id: 70, name: 'Edith', species: 'HU', role: 'WI', world: 'Prismara', theme: 'WU', culture: 'WE', gender: 'F', imageUrl: '/characters/prismara/azoriusWizard.png' },
  { id: 71, name: 'Elowen', species: 'HA', role: 'BD', world: 'Prismara', theme: 'GWU', culture: 'WE', gender: 'F', imageUrl: '/characters/prismara/bantBard.png' },
  { id: 72, name: 'Reina', species: 'EL', role: 'DR', world: 'Prismara', theme: 'GWU', culture: 'EA', gender: 'F', imageUrl: '/characters/prismara/bantDruid.png' },
  { id: 73, name: 'Emiliano', species: 'HU', role: 'RA', world: 'Prismara', theme: 'GWU', culture: 'CA', gender: 'M', imageUrl: '/characters/prismara/bantRanger.png' },
  { id: 74, name: 'Dev', species: 'DW', role: 'CL', world: 'Prismara', theme: 'RW', culture: 'SA', gender: 'M', imageUrl: '/characters/prismara/borosCleric.png' },
  { id: 75, name: 'Beatrice', species: 'OR', role: 'FI', world: 'Prismara', theme: 'RW', culture: 'WE', gender: 'F', imageUrl: '/characters/prismara/borosFighter.png' },
  { id: 76, name: 'Zuzana', species: 'HU', role: 'MO', world: 'Prismara', theme: 'RW', culture: 'EE', gender: 'F', imageUrl: '/characters/prismara/borosMonk.png' },
  { id: 77, name: 'Kavya', species: 'OR', role: 'MO', world: 'Prismara', theme: 'UB', culture: 'SA', gender: 'F', imageUrl: '/characters/prismara/dimirMonk.png' },
  { id: 78, name: 'Takumi', species: 'HU', role: 'RO', world: 'Prismara', theme: 'UB', culture: 'EA', gender: 'M', imageUrl: '/characters/prismara/dimirRogue.png' }, 
  { id: 79, name: 'Esi', species: 'GN', role: 'WI', world: 'Prismara', theme: 'UB', culture: 'AF', gender: 'F', imageUrl: '/characters/prismara/dimirWizard.png' }, 
  { id: 80, name: 'Valeria', species: 'HU', role: 'AR', world: 'Prismara', theme: 'WUB', culture: 'CA', gender: 'F', imageUrl: '/characters/prismara/esperArtificer.png' },
  { id: 81, name: 'Nana', species: 'DW', role: 'SO', world: 'Prismara', theme: 'WUB', culture: 'AF', gender: 'M', imageUrl: '/characters/prismara/esperSorcerer.png' },
  { id: 82, name: 'Satsuki', species: 'EL', role: 'WI', world: 'Prismara', theme: 'WUB', culture: 'EA', gender: 'F', imageUrl: '/characters/prismara/esperWizard.png' }, 
  { id: 83, name: 'Veronika', species: 'TI', role: 'DR', world: 'Prismara', theme: 'BG', culture: 'EE', gender: 'F', imageUrl: '/characters/prismara/golgariDruid.png' },
  { id: 84, name: 'Daichi', species: 'OR', role: 'RA', world: 'Prismara', theme: 'BG', culture: 'EA', gender: 'M', imageUrl: '/characters/prismara/golgariRanger.png' },
  { id: 85, name: 'Ama', species: 'HU', role: 'WA', world: 'Prismara', theme: 'BG', culture: 'AF', gender: 'F', imageUrl: '/characters/prismara/golgariWarlock.png' },
  { id: 86, name: 'Arjun', species: 'DW', role: 'AR', world: 'Prismara', theme: 'UBR', culture: 'SA', gender: 'M', imageUrl: '/characters/prismara/grixisArtificer.png' },
  { id: 87, name: 'Itzel', species: 'HU', role: 'BD', world: 'Prismara', theme: 'UBR', culture: 'CA', gender: 'F', imageUrl: '/characters/prismara/grixisBard.png' },
  { id: 88, name: 'Yaw', species: 'EL', role: 'RO', world: 'Prismara', theme: 'UBR', culture: 'AF', gender: 'M', imageUrl: '/characters/prismara/grixisRogue.png' },
  { id: 89, name: 'Akousa', species: 'HU', role: 'BB', world: 'Prismara', theme: 'RG', culture: 'AF', gender: 'F', imageUrl: '/characters/prismara/gruulBarbarian.png' },
  { id: 90, name: 'Haruto', species: 'GO', role: 'FI', world: 'Prismara', theme: 'RG', culture: 'EA', gender: 'M', imageUrl: '/characters/prismara/gruulFighter.png' },
  { id: 91, name: 'Meera', species: 'HA', role: 'RA', world: 'Prismara', theme: 'RG', culture: 'SA', gender: 'F', imageUrl: '/characters/prismara/gruulRanger.png' },
  { id: 92, name: 'Tereza', species: 'DB', role: 'AR', world: 'Prismara', theme: 'UR', culture: 'EE', gender: 'F', imageUrl: '/characters/prismara/izzetArtificer.png' },
  { id: 93, name: 'Ananya', species: 'HU', role: 'RO', world: 'Prismara', theme: 'UR', culture: 'SA', gender: 'F', imageUrl: '/characters/prismara/izzetRogue.png' },
  { id: 94, name: 'Ignacio', species: 'HU', role: 'WI', world: 'Prismara', theme: 'UR', culture: 'CA', gender: 'M', imageUrl: '/characters/prismara/izzetWizard.png' },
  { id: 95, name: 'Rohan', species: 'HU', role: 'FI', world: 'Prismara', theme: 'URW', culture: 'SA', gender: 'M', imageUrl: '/characters/prismara/jeskaiFighter.png' },
  { id: 96, name: 'Adwoa', species: 'HU', role: 'PA', world: 'Prismara', theme: 'URW', culture: 'AF', gender: 'F', imageUrl: '/characters/prismara/jeskaiPaladin.png' },
  { id: 97, name: 'Lukas', species: 'TI', role: 'WI', world: 'Prismara', theme: 'URW', culture: 'EE', gender: 'M', imageUrl: '/characters/prismara/jeskaiWizard.png' },
  { id: 98, name: 'Mateo', species: 'OR', role: 'BB', world: 'Prismara', theme: 'BRG', culture: 'CA', gender: 'M', imageUrl: '/characters/prismara/jundBarbarian.png' },
  { id: 99, name: 'Rosalind', species: "DW", role: 'RA', world: 'Prismara', theme: 'BRG', culture: 'WE', gender: 'F', imageUrl: '/characters/prismara/jundRanger.png' },
  { id: 100, name: 'Itsuki', species: 'HU', role: 'SO', world: 'Prismara', theme: 'BRG', culture: 'EA', gender: 'M', imageUrl: '/characters/prismara/jundSorcerer.png' },
  { id: 101, name: 'Ren', species: 'DB', role: 'BB', world: 'Prismara', theme: 'RWB', culture: 'EA', gender: 'M', imageUrl: '/characters/prismara/marduBarbarian.png' },
  { id: 102, name: 'Ximena', species: 'HU', role: 'CL', world: 'Prismara', theme: 'RWB', culture: 'CA', gender: 'F', imageUrl: '/characters/prismara/marduCleric.png'},
  { id: 103, name: 'Ondrej', species: 'AA', role: 'SO', world: 'Prismara', theme: 'RWB', culture: 'EE', gender: 'M', imageUrl: '/characters/prismara/marduSorcerer.png' },
  { id: 104, name: 'Tereza', species: 'GO', role: 'BB', world: 'Prismara', theme: 'RGW', culture: 'EE', gender: 'F', imageUrl: '/characters/prismara/nayaBarbarian.png' },
  { id: 105, name: 'Arjun', species: 'EL', role: 'BD', world: 'Prismara', theme: 'RGW', culture: 'SA', gender: 'M', imageUrl: '/characters/prismara/nayaBard.png' },
  { id: 106, name: 'Tristan', species: 'HU', role: 'PA', world: 'Prismara', theme: 'RGW', culture: 'WE', gender: 'M', imageUrl: '/characters/prismara/nayaPaladin.png' },
  { id: 107, name: 'Abena', species: 'TI', role: 'CL', world: 'Prismara', theme: 'WB', culture: 'AF', gender: 'F', imageUrl: '/characters/prismara/orzhovCleric.png' },
  { id: 108, name: 'Rodrigo', species: 'HU', role: 'PA', world: 'Prismara', theme: 'WB', culture: 'CA', gender: 'M', imageUrl: '/characters/prismara/orzhovPaladin.png' },
  { id: 109, name: 'Hikari', species: 'AA', role: 'WA', world: 'Prismara', theme: 'WB', culture: 'EA', gender: 'F', imageUrl: '/characters/prismara/orzhovWarlock.png' }, 
  { id: 110, name: 'Klara', species: 'HU', role: 'BD', world: 'Prismara', theme: 'BR', culture: 'EE', gender: 'F', imageUrl: '/characters/prismara/rakdosBard.png' },
  { id: 111, name: 'Rowan', species: 'HA', role: 'RO', world: 'Prismara', theme: 'BR', culture: 'WE', gender: 'M', imageUrl: '/characters/prismara/rakdosRogue.png' },
  { id: 112, name: 'Vikram', species: 'TI', role: 'WA', world: 'Prismara', theme: 'BR', culture: 'SA', gender: 'M', imageUrl: '/characters/prismara/rakdosWarlock.png' }, 
  { id: 113, name: 'Kabir', species: 'HA', role: 'DR', world: 'Prismara', theme: 'GW', culture: 'SA', gender: 'M', imageUrl: '/characters/prismara/selesnyaDruid.png' },
  { id: 114, name: 'Citlali', species: 'DW', role: 'FI', world: 'Prismara', theme: 'GW', culture: 'CA', gender: 'F', imageUrl: '/characters/prismara/selesnyaFighter.png' },
  { id: 115, name: 'Miroslav', species: 'HU', role: 'PA', world: 'Prismara', theme: 'GW', culture: 'EE', gender: 'M', imageUrl: '/characters/prismara/selesnyaPaladin.png' },
  { id: 116, name: 'Edmund', species: 'GN', role: 'AR', world: 'Prismara', theme: 'GU', culture: 'WE', gender: 'M', imageUrl: '/characters/prismara/simicArtificer.png' },
  { id: 117, name: 'Diego', species: 'HU', role: 'DR', world: 'Prismara', theme: 'GU', culture: 'CA', gender: 'M', imageUrl: '/characters/prismara/simicDruid.png' },
  { id: 118, name: 'Eliska', species: 'EL', role: 'RA', world: 'Prismara', theme: 'GU', culture: 'EE', gender: 'F', imageUrl: '/characters/prismara/simicRanger.png' },
  { id: 119, name: 'Nayeli', species: 'DW', role: 'RO', world: 'Prismara', theme: 'BGU', culture: 'CA', gender: 'F', imageUrl: '/characters/prismara/sultaiRogue.png' },
  { id: 120, name: 'Evelyn', species: 'HU', role: 'SO', world: 'Prismara', theme: 'BGU', culture: 'WE', gender: 'F', imageUrl: '/characters/prismara/sultaiSorcerer.png' },
  { id: 121, name: 'Vaclav', species: 'HU', role: 'WA', world: 'Prismara', theme: 'BGU', culture: 'EE', gender: 'M', imageUrl: '/characters/prismara/sultaiWarlock.png' }, 
  { id: 122, name: 'Kwame', species: 'HU', role: 'BD', world: 'Prismara', theme: 'GUR', culture: 'AF', gender: 'M', imageUrl: '/characters/prismara/temurBard.png' }, 
  { id: 123, name: 'Alistair', species: 'EL', role: 'MO', world: 'Prismara', theme: 'GUR', culture: 'WE', gender: 'M', imageUrl: '/characters/prismara/temurMonk.png' }, 
  { id: 124, name: 'Ishani', species: 'HU', role: 'SO', world: 'Prismara', theme: 'GUR', culture: 'SA', gender: 'F', imageUrl: '/characters/prismara/temurSorcerer.png' },

  { id: 125, name: 'Mi-Young', species: 'HU', role: 'SO', world: 'Aethryn', theme: 'UR', culture: 'EA', gender: 'F', imageUrl: '/characters/aethryn/miyoung.png' },
  { id: 126, name: 'Raghav', species: 'EO', role: 'DR', world: 'Aethryn', theme: 'BG', culture: 'SA', gender: 'M', imageUrl: '/characters/aethryn/raghav.png' },

  { id: 127, name: 'Jun-Ho', species: 'HU', role: 'AR', world: 'Eryndor', theme: 'UR', culture: 'EA', gender: 'M', imageUrl: '/characters/eryndor/aurelithArtificer.png' },
  { id: 128, name: 'Elodie', species: 'EL', role: 'CL', world: 'Eryndor', theme: 'GW', culture: 'WE', gender: 'F', imageUrl: '/characters/eryndor/aurelithCleric.png' },
  //{ id: 129, name: 'Batu', species: 'DB', role: 'SO', world: 'Eryndor', theme: 'UR', culture: 'EA', gender: 'M', imageUrl: '/characters/eryndor/batu.png' },
  //{ id: 130, name: 'Cassian', species: 'TI', role: 'BD', world: 'Eryndor', theme: 'UR', culture: 'EE', gender: 'M', imageUrl: '/characters/eryndor/cassian.png' },
  { id: 131, name: 'Torin', species: 'EM', role: 'FI', world: 'Eryndor', theme: 'RW', culture: 'EE', gender: 'M', imageUrl: '/characters/eryndor/cindrathFighter.png' },
  { id: 132, name: 'Celeste', species: 'EM', role: 'WI', world: 'Eryndor', theme: 'UB', culture: 'EA', gender: 'F', imageUrl: '/characters/eryndor/cindrathWizard.png' },
  //{ id: 133, name: 'Dara', species: 'HU', role: 'BB', world: 'Eryndor', theme: 'BR', culture: 'EE', gender: 'F', imageUrl: '/characters/eryndor/dara.png' },
  { id: 134, name: 'Gwyn', species: 'EL', role: 'DR', world: 'Eryndor', theme: 'BG', culture: 'WE', gender: 'M', imageUrl: '/characters/eryndor/eldrenorDruid.png' },
  { id: 135, name: 'Alessandra', species: 'HU', role: 'WI', world: 'Eryndor', theme: 'WU', culture: 'WE', gender: 'F', imageUrl: '/characters/eryndor/eldrenorWizard.png' },
  //{ id: 136, name: 'Elian', species: 'EL', role: 'DR', world: 'Eryndor', theme: 'GU', culture: 'WE', gender: 'M', imageUrl: '/characters/eryndor/elian.png' },
  //{ id: 137, name: 'Kesh', species: 'HO', role: 'RO', world: 'Eryndor', theme: 'BG', culture: 'SA', gender: 'M', imageUrl: '/characters/eryndor/kesh.png' },
  { id: 138, name: 'Abena', species: 'HE', role: 'CL', world: 'Eryndor', theme: 'WB', culture: 'AF', gender: 'F', imageUrl: '/characters/eryndor/kharadunCleric.png' },
  { id: 139, name: 'Samba', species: 'HO', role: 'RA', world: 'Eryndor', theme: 'RG', culture: 'AF', gender: 'M', imageUrl: '/characters/eryndor/kharadunRanger.png' },
  //{ id: 140, name: 'Mara', species: 'DW', role: 'RA', world: 'Eryndor', theme: 'BG', culture: 'WE', gender: 'F', imageUrl: '/characters/eryndor/mara.png' },
  //{ id: 141, name: 'Mei', species: 'HU', role: 'MO', world: 'Eryndor', theme: 'WR', culture: 'EA', gender: 'F', imageUrl: '/characters/eryndor/mei.png' },
  //{ id: 142, name: 'Oren', species: 'DW', role: 'FI', world: 'Eryndor', theme: 'WB', culture: 'EE', gender: 'M', imageUrl: '/characters/eryndor/oren.png' },
  //{ id: 143, name: 'Ren', species: 'HU', role: 'WI', world: 'Eryndor', theme: 'WU', culture: 'EA', gender: 'F', imageUrl: '/characters/eryndor/ren.png' },
  //{ id: 144, name: 'Samira', species: 'HU', role: 'CL', world: 'Eryndor', theme: 'WG', culture: 'SA', gender: 'F', imageUrl: '/characters/eryndor/samira.png' },
  //{ id: 145, name: 'Sarnai', species: 'HU', role: 'RA', world: 'Eryndor', theme: 'RG', culture: 'EA', gender: 'M', imageUrl: '/characters/eryndor/sarnai.png' },
  //{ id: 146, name: 'Seraphine', species: 'HU', role: 'PA', world: 'Eryndor', theme: 'WB', culture: 'WE', gender: 'F', imageUrl: '/characters/eryndor/seraphine.png' },
  //{ id: 147, name: 'Talia', species: 'HU', role: 'FI', world: 'Eryndor', theme: 'WR', culture: 'EE', gender: 'F', imageUrl: '/characters/eryndor/talia.png' },
  //{ id: 148, name: 'Taren', species: 'HU', role: 'DR', world: 'Eryndor', theme: 'GU', culture: 'WE', gender: 'M', imageUrl: '/characters/eryndor/taren.png' },
  { id: 149, name: 'Ragnar', species: 'DB', role: 'BB', world: 'Eryndor', theme: 'BR', culture: 'WE', gender: 'M', imageUrl: '/characters/eryndor/varkhassaBarbarian.png' },
  { id: 150, name: 'Niamh', species: 'DB', role: 'DR', world: 'Eryndor', theme: 'GU', culture: 'WE', gender: 'F', imageUrl: '/characters/eryndor/varkhassaDruid.png' },
  //{ id: 151, name: 'Veyra', species: 'EL', role: 'WA', world: 'Eryndor', theme: 'UB', culture: 'WE', gender: 'F', imageUrl: '/characters/eryndor/veyra.png' },

  { id: 152, name: 'Drakon', species: 'DB', role: 'PA', world: 'Dragonia', theme: 'B', culture: 'EE', gender: 'M', imageUrl: '/characters/dragonia/black.png' },
  { id: 153, name: 'Sylaris', species: 'DB', role: 'SO', world: 'Dragonia', theme: 'U', culture: 'SA', gender: 'F', imageUrl: '/characters/dragonia/blue.png' },
  { id: 154, name: 'Talyren', species: 'DB', role: 'WA', world: 'Dragonia', theme: 'UR', culture: 'EE', gender: 'M', imageUrl: '/characters/dragonia/bronze.png' },
  { id: 155, name: 'Seralyth', species: 'DB', role: 'BD', world: 'Dragonia', theme: 'R', culture: 'EE', gender: 'F', imageUrl: '/characters/dragonia/copper.png' },
  { id: 156, name: 'Saryn', species: 'DB', role: 'MO', world: 'Dragonia', theme: 'W', culture: 'EA', gender: 'M', imageUrl: '/characters/dragonia/gold.png' },
  { id: 157, name: 'Veshra', species: 'DB', role: 'RO', world: 'Dragonia', theme: 'BG', culture: 'SA', gender: 'F', imageUrl: '/characters/dragonia/green.png' },
  { id: 158, name: 'Rorik', species: 'DB', role: 'PA', world: 'Dragonia', theme: 'RW', culture: 'WE', gender: 'M', imageUrl: '/characters/dragonia/red.png' },
  { id: 159, name: 'Valen', species: 'DB', role: 'FI', world: 'Dragonia', theme: 'WU', culture: 'WE', gender: 'M', imageUrl: '/characters/dragonia/silver.png' },
  { id: 160, name: 'Kaelor', species: 'DB', role: 'BB', world: 'Dragonia', theme: 'RW', culture: 'WE', gender: 'M', imageUrl: '/characters/dragonia/white.png' },

  { id: 161, name: 'Nerina', species: 'EM', role: 'CL', world: 'Trajan', theme: 'WU', culture: 'WE', gender: 'F', imageUrl: '/characters/trajan/nerina.png' },

  { id: 162, name: 'Alela', species: 'EL', role: 'WA', world: 'Commandia', theme: 'UB', culture: 'WE', gender: 'F', imageUrl: '/characters/commandia/alela.png' },
  { id: 163, name: 'Axonil', species: 'GO', role: 'SO', world: 'Commandia', theme: 'R', culture: 'CA', gender: 'M', imageUrl: '/characters/commandia/axonil.png' },
  { id: 164, name: 'Bello', species: 'BF', role: 'BD', world: 'Commandia', theme: 'RG', culture: 'WE', gender: 'M', imageUrl: '/characters/commandia/bello.png' },
  { id: 165, name: 'Betor', species: 'DB', role: 'CL', world: 'Commandia', theme: 'WBG', culture: 'SA', gender: 'F', imageUrl: '/characters/commandia/betor.png' },
  { id: 166, name: 'Greasefang', species: 'BF', role: 'AR', world: 'Commandia', theme: 'WB', culture: 'EA', gender: 'F', imageUrl: '/characters/commandia/greasefang.png' },
  { id: 167, name: 'Hakbal', species: 'ME', role: 'RA', world: 'Commandia', theme: 'GU', culture: 'CA', gender: 'M', imageUrl: '/characters/commandia/hakbal.png' },
  { id: 168, name: 'Isshin', species: 'HU', role: 'FI', world: 'Commandia', theme: 'RWB', culture: 'EA', gender: 'M', imageUrl: '/characters/commandia/isshin.png' },
  { id: 169, name: 'Korvold', species: 'DB', role: 'WA', world: 'Commandia', theme: 'BRG', culture: 'WE', gender: 'M', imageUrl: '/characters/commandia/korvold.png' },
  { id: 170, name: 'Lathril', species: 'EL', role: 'RO', world: 'Commandia', theme: 'BG', culture: 'WE', gender: 'F', imageUrl: '/characters/commandia/lathril.png' },
  { id: 171, name: 'Millicent', species: 'AA', role: 'CL', world: 'Commandia', theme: 'WU', culture: 'EE', gender: 'F', imageUrl: '/characters/commandia/millicent.png' },
  { id: 172, name: 'Nahiri', species: 'HU', role: 'FI', world: 'Commandia', theme: 'RW', culture: 'WE', gender: 'F', imageUrl: '/characters/commandia/nahiri.png' },
  { id: 173, name: 'Satoru', species: 'HU', role: 'RO', world: 'Commandia', theme: 'UB', culture: 'EA', gender: 'M', imageUrl: '/characters/commandia/satoru.png' },
  { id: 174, name: 'Stella', species: 'HU', role: 'SO', world: 'Commandia', theme: 'UR', culture: 'EA', gender: 'F', imageUrl: '/characters/commandia/stella.png' },
  { id: 175, name: 'Teval', species: 'DB', role: 'DR', world: 'Commandia', theme: 'BGU', culture: 'SA', gender: 'M', imageUrl: '/characters/commandia/teval.png' },
  { id: 176, name: 'Ureni', species: 'DB', role: 'BB', world: 'Commandia', theme: 'GUR', culture: 'EA', gender: 'F', imageUrl: '/characters/commandia/ureni.png' },

  { id: 177, name: 'Anjali', species: 'OR', role: 'RA', world: 'Tenisles', theme: 'BG', culture: 'SA', gender: 'F', imageUrl: '/characters/tenisles/bg-anjali.png' },
  { id: 178, name: 'Altantsetseg', species: 'OR', role: 'DR', world: 'Tenisles', theme: 'BG', culture: 'EA', gender: 'F', imageUrl: '/characters/tenisles/bg-atlant.png' },
  { id: 179, name: 'Balam', species: 'DB', role: 'WA', world: 'Tenisles', theme: 'BG', culture: 'CA', gender: 'M', imageUrl: '/characters/tenisles/bg-balam.png' },
  { id: 180, name: 'Arslan', species: 'DB', role: 'BB', world: 'Tenisles', theme: 'BR', culture: 'EA', gender: 'M', imageUrl: '/characters/tenisles/br-arslan.png' },
  { id: 181, name: 'Malik', species: 'OR', role: 'RO', world: 'Tenisles', theme: 'BR', culture: 'AF', gender: 'M', imageUrl: '/characters/tenisles/br-malik.png' },
  { id: 182, name: 'Mariama', species: 'OR', role: 'SO', world: 'Tenisles', theme: 'BR', culture: 'AF', gender: 'F', imageUrl: '/characters/tenisles/br-mariama.png' },
  { id: 183, name: 'Killa', species: 'EL', role: 'DR', world: 'Tenisles', theme: 'GU', culture: 'CA', gender: 'F', imageUrl: '/characters/tenisles/gu-killa.png' },
  { id: 184, name: 'Sopheak', species: 'DB', role: 'AR', world: 'Tenisles', theme: 'GU', culture: 'SA', gender: 'F', imageUrl: '/characters/tenisles/gu-sopheak.png' },
  { id: 185, name: 'Tran', species: 'EL', role: 'WI', world: 'Tenisles', theme: 'GU', culture: 'EA', gender: 'M', imageUrl: '/characters/tenisles/gu-tran.png' }, 
  { id: 186, name: 'Dawit', species: 'BF', role: 'CL', world: 'Tenisles', theme: 'GW', culture: 'AF', gender: 'M', imageUrl: '/characters/tenisles/gw-dawit.png' },
  { id: 187, name: 'Kofi', species: 'HA', role: 'DR', world: 'Tenisles', theme: 'GW', culture: 'AF', gender: 'M', imageUrl: '/characters/tenisles/gw-kofi.png' },
  { id: 188, name: 'Lin', species: 'DW', role: 'PA', world: 'Tenisles', theme: 'GW', culture: 'EA', gender: 'F', imageUrl: '/characters/tenisles/gw-lin.png' },
  { id: 189, name: 'Baraka', species: 'DW', role: 'BB', world: 'Tenisles', theme: 'RG', culture: 'AF', gender: 'M', imageUrl: '/characters/tenisles/rg-baraka.png' },
  { id: 190, name: 'Moana', species: 'HU', role: 'BD', world: 'Tenisles', theme: 'RG', culture: 'EA', gender: 'F', imageUrl: '/characters/tenisles/rg-moana.png' },
  { id: 191, name: 'Nia', species: 'HU', role: 'RA', world: 'Tenisles', theme: 'RG', culture: 'AF', gender: 'F', imageUrl: '/characters/tenisles/rg-nia.png' },
  { id: 192, name: 'Bjorn', species: 'DW', role: 'FI', world: 'Tenisles', theme: 'RW', culture: 'WE', gender: 'M', imageUrl: '/characters/tenisles/rw-bjorn.png' },
  { id: 193, name: 'Haruto', species: 'DB', role: 'MO', world: 'Tenisles', theme: 'RW', culture: 'EA', gender: 'M', imageUrl: '/characters/tenisles/rw-haruto.png' },
  { id: 194, name: 'Xochitl', species: 'AA', role: 'CL', world: 'Tenisles', theme: 'RW', culture: 'CA', gender: 'F', imageUrl: '/characters/tenisles/rw-xochitl.png' },
  { id: 195, name: 'Abena', species: 'GN', role: 'WA', world: 'Tenisles', theme: 'UB', culture: 'AF', gender: 'F', imageUrl: '/characters/tenisles/ub-abena.png' },
  { id: 196, name: 'Darius', species: 'GN', role: 'WI', world: 'Tenisles', theme: 'UB', culture: 'SA', gender: 'M', imageUrl: '/characters/tenisles/ub-darius.png' },
  { id: 197, name: 'Thalassa', species: 'ME', role: 'RO', world: 'Tenisles', theme: 'UB', culture: 'EE', gender: 'F', imageUrl: '/characters/tenisles/ub-thalassa.png' },
  { id: 198, name: 'Ines', species: 'TI', role: 'BD', world: 'Tenisles', theme: 'UR', culture: 'CA', gender: 'F', imageUrl: '/characters/tenisles/ur-ines.png' },
  { id: 199, name: 'Timur', species: 'DB', role: 'SO', world: 'Tenisles', theme: 'UR', culture: 'EA', gender: 'M', imageUrl: '/characters/tenisles/ur-timur.png' },
  { id: 200, name: 'Zhang', species: 'EL', role: 'AR', world: 'Tenisles', theme: 'UR', culture: 'EA', gender: 'M', imageUrl: '/characters/tenisles/ur-zhang.png' },
  { id: 201, name: 'Aissata', species: 'HU', role: 'CL', world: 'Tenisles', theme: 'WB', culture: 'AF', gender: 'F', imageUrl: '/characters/tenisles/wb-aissata.png' },
  { id: 202, name: 'Ardeshir', species: 'EL', role: 'FI', world: 'Tenisles', theme: 'WB', culture: 'SA', gender: 'M', imageUrl: '/characters/tenisles/wb-ardeshir.png' },
  { id: 203, name: 'Theodora', species: 'TI', role: 'PA', world: 'Tenisles', theme: 'WB', culture: 'EE', gender: 'F', imageUrl: '/characters/tenisles/wb-theodora.png' }, 
  { id: 204, name: 'Akiko', species: 'HU', role: 'MO', world: 'Tenisles', theme: 'WU', culture: 'EA', gender: 'F', imageUrl: '/characters/tenisles/wu-akiko.png' },
  { id: 205, name: 'Caterina', species: 'HU', role: 'AR', world: 'Tenisles', theme: 'WU', culture: 'WE', gender: 'F', imageUrl: '/characters/tenisles/wu-caterina.png' },
  { id: 206, name: 'Seo', species: 'HU', role: 'WI', world: 'Tenisles', theme: 'WU', culture: 'EA', gender: 'F', imageUrl: '/characters/tenisles/wu-seo.png' }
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
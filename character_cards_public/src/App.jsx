import { useMemo, useState } from 'react'
import './App.css'
import { CHARACTERS } from './data/characters'
import {
  FILTER_KEYS,
  FILTER_LABELS,
  FILTER_OPTIONS,
  SPECIES_COMPONENTS,
} from './data/filterConfig'

const MODE_OPTIONS = ['at least', 'at most', 'exactly']

const SORT_OPTIONS = [
  { value: 'name', label: 'Name (A-Z)' },
  { value: 'species', label: 'Species' },
  { value: 'role', label: 'Class' },
  { value: 'world', label: 'World' },
  { value: 'theme', label: 'Theme' },
  { value: 'culture', label: 'Culture' },
  { value: 'gender', label: 'Gender' },
]

const THEME_DISPLAY_LABELS = {
  Faith: 'Faith - White',
  Wild: 'Wild - Green',
  Book: 'Book - Blue',
  Song: 'Song - Black',
  Storm: 'Storm - Red',
  Forge: 'Forge - Colorless',
}

const THEME_STYLE_CLASSES = {
  Faith: 'theme-white',
  Wild: 'theme-green',
  Book: 'theme-blue',
  Song: 'theme-black',
  Storm: 'theme-red',
  Forge: 'theme-colorless',
}

function FilterGroup({
  title,
  options,
  selected,
  onToggle,
  onSelectAll,
  onClear,
  mode,
  onModeChange,
  getOptionLabel,
  getOptionClass,
}) {
  const sortedOptions = [...options].sort((a, b) => a.localeCompare(b))

  return (
    <fieldset className="filter-group">
      <legend>{title}</legend>
      {mode && onModeChange ? (
        <div className="mode-toggle" role="group" aria-label={`${title} matching mode`}>
          {MODE_OPTIONS.map((modeOption) => (
            <button
              key={modeOption}
              type="button"
              className={mode === modeOption ? 'active' : ''}
              aria-pressed={mode === modeOption}
              onClick={() => onModeChange(modeOption)}
            >
              {modeOption}
            </button>
          ))}
        </div>
      ) : null}
      <div className="group-actions">
        <button type="button" onClick={onSelectAll}>
          Select all
        </button>
        <button type="button" onClick={onClear}>
          Clear
        </button>
      </div>
      <div className="filter-options">
        {sortedOptions.map((option) => {
          const id = `${title}-${option}`
          return (
            <label key={option} htmlFor={id}>
              <input
                id={id}
                type="checkbox"
                checked={selected.includes(option)}
                onChange={() => onToggle(option)}
              />
              <span
                className={getOptionClass ? `theme-option ${getOptionClass(option)}` : undefined}
              >
                {getOptionLabel ? getOptionLabel(option) : option}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

function createEmptyFilters() {
  return {
    species: [],
    role: [],
    world: [],
    theme: [],
    culture: [],
    gender: [],
  }
}

function setEquals(a, b) {
  if (a.size !== b.size) {
    return false
  }
  for (const value of a) {
    if (!b.has(value)) {
      return false
    }
  }
  return true
}

function getSpeciesComponents(species) {
  return SPECIES_COMPONENTS[species] ?? [species]
}

function getThemeDisplayLabel(theme) {
  return THEME_DISPLAY_LABELS[theme] ?? theme
}

function getThemeStyleClass(theme) {
  return THEME_STYLE_CLASSES[theme] ?? ''
}

function getSelectedSpeciesComponents(selected) {
  const selectedComponents = new Set()

  for (const value of selected) {
    for (const component of getSpeciesComponents(value)) {
      selectedComponents.add(component)
    }
  }

  return selectedComponents
}

function matchesByMode(values, selected, mode) {
  const characterSet = new Set(values)
  const selectedSet = new Set(selected)

  if (mode === 'at least') {
    return [...selectedSet].every((value) => characterSet.has(value))
  }

  if (mode === 'at most') {
    return (
      [...characterSet].every((value) => selectedSet.has(value))
      && [...characterSet].some((value) => selectedSet.has(value))
    )
  }

  if (mode === 'exactly') {
    return setEquals(characterSet, selectedSet)
  }

  return false
}

function matchesSpeciesByMode(species, selected, mode) {
  const components = getSpeciesComponents(species)
  const selectedSet = getSelectedSpeciesComponents(selected)
  const componentSet = new Set(components)

  if (mode === 'at least') {
    return [...selectedSet].every((value) => componentSet.has(value))
  }

  if (mode === 'at most') {
    return (
      [...componentSet].every((value) => selectedSet.has(value))
      && [...componentSet].some((value) => selectedSet.has(value))
    )
  }

  if (mode === 'exactly') {
    return setEquals(componentSet, selectedSet)
  }

  return false
}

function compareText(a, b) {
  return a.localeCompare(b, undefined, { sensitivity: 'base' })
}

function getSortValue(character, sortBy) {
  if (sortBy === 'theme') {
    return character.theme.join(' / ')
  }

  return character[sortBy]
}

function App() {
  const [filters, setFilters] = useState(createEmptyFilters())
  const [sortBy, setSortBy] = useState('name')
  const [cardsPerRow, setCardsPerRow] = useState(4)
  const [showCardDetails, setShowCardDetails] = useState(true)
  const [matchModes, setMatchModes] = useState({
    species: 'at least',
    theme: 'at least',
  })

  const filteredCharacters = useMemo(
    () =>
      CHARACTERS.filter((character) =>
        FILTER_KEYS.every((key) => {
          const selected = filters[key]
          if (selected.length === 0) {
            return true
          }

          if (key === 'species') {
            return matchesSpeciesByMode(character.species, selected, matchModes.species)
          }

          if (key === 'theme') {
            return matchesByMode(character.theme, selected, matchModes.theme)
          }

          return selected.includes(character[key])
        }),
      ),
    [filters, matchModes],
  )

  const sortedCharacters = useMemo(() => {
    return [...filteredCharacters].sort((a, b) => {
      if (sortBy === 'name') {
        const byName = compareText(a.name, b.name)
        return byName !== 0 ? byName : a.id - b.id
      }

      const byPrimary = compareText(getSortValue(a, sortBy), getSortValue(b, sortBy))
      if (byPrimary !== 0) {
        return byPrimary
      }

      const byName = compareText(a.name, b.name)
      return byName !== 0 ? byName : a.id - b.id
    })
  }, [filteredCharacters, sortBy])

  function toggleFilterSelection(filterKey, value) {
    setFilters((current) => {
      const alreadySelected = current[filterKey].includes(value)
      const nextSelection = alreadySelected
        ? current[filterKey].filter((item) => item !== value)
        : [...current[filterKey], value]

      return {
        ...current,
        [filterKey]: nextSelection,
      }
    })
  }

  function clearFilters() {
    setFilters(createEmptyFilters())
  }

  function selectAllInCategory(filterKey) {
    setFilters((current) => ({
      ...current,
      [filterKey]: [...FILTER_OPTIONS[filterKey]],
    }))
  }

  function clearCategory(filterKey) {
    setFilters((current) => ({
      ...current,
      [filterKey]: [],
    }))
  }

  function setMatchMode(filterKey, mode) {
    setMatchModes((current) => ({
      ...current,
      [filterKey]: mode,
    }))
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <p className="eyebrow">Campaign Atlas</p>
        <h1>Character Card Browser</h1>
        <p>
          Start with 18 characters now, then keep expanding your gallery as your worlds grow.
        </p>
      </header>

      <section className="layout-grid">
        <aside className="filters-panel">
          <h2>Filters</h2>
          <div className="filters-body">
            {FILTER_KEYS.map((key) => (
              <FilterGroup
                key={key}
                title={FILTER_LABELS[key]}
                options={FILTER_OPTIONS[key]}
                selected={filters[key]}
                onToggle={(value) => toggleFilterSelection(key, value)}
                onSelectAll={() => selectAllInCategory(key)}
                onClear={() => clearCategory(key)}
                mode={key === 'species' || key === 'theme' ? matchModes[key] : undefined}
                onModeChange={
                  key === 'species' || key === 'theme'
                    ? (mode) => setMatchMode(key, mode)
                    : undefined
                }
                getOptionLabel={
                  key === 'theme'
                    ? (value) => getThemeDisplayLabel(value)
                    : undefined
                }
                getOptionClass={
                  key === 'theme'
                    ? (value) => getThemeStyleClass(value)
                    : undefined
                }
              />
            ))}

            <div className="actions-row">
              <button type="button" className="secondary" onClick={clearFilters}>
                Clear
              </button>
            </div>
          </div>
        </aside>

        <section className="results-panel" aria-live="polite">
          <div className="results-header">
            <div>
              <h2>Results</h2>
              <p>
                Showing {filteredCharacters.length} of {CHARACTERS.length}
              </p>
            </div>
            <div className="results-controls">
              <label className="sort-control">
                <span>Sort by</span>
                <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="row-count-control">
                <span>Cards per row: {cardsPerRow}</span>
                <input
                  type="range"
                  min="2"
                  max="6"
                  step="1"
                  value={cardsPerRow}
                  onChange={(event) => setCardsPerRow(Number(event.target.value))}
                />
              </label>

              <label className="details-toggle-control">
                <input
                  type="checkbox"
                  checked={showCardDetails}
                  onChange={(event) => setShowCardDetails(event.target.checked)}
                />
                <span>Show card details</span>
              </label>
            </div>
          </div>

          <div className="results-body">
            {filteredCharacters.length === 0 ? (
              <div className="empty-state">
                <p>No characters match this filter combo yet.</p>
                <p>Try relaxing one category.</p>
              </div>
            ) : (
              <ul className="card-grid" style={{ '--cards-per-row': cardsPerRow }}>
                {sortedCharacters.map((character) => (
                  <li key={character.id} className="character-card">
                    <img src={character.imageUrl} alt={character.name} loading="lazy" />
                    {showCardDetails ? (
                      <div className="card-copy">
                        <h3>{character.name}</h3>
                        <p>{character.species}</p>
                        <p>{character.role}</p>
                        <p>{character.world}</p>
                        <p className="theme-row">
                          {character.theme.map((value) => (
                            <span
                              key={value}
                              className={`theme-pill ${getThemeStyleClass(value)}`}
                            >
                              {getThemeDisplayLabel(value)}
                            </span>
                          ))}
                        </p>
                        <p>{character.culture}</p>
                        <p>{character.gender}</p>
                      </div>
                    ) : null}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </section>
    </main>
  )
}

export default App

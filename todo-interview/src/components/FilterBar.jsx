// FilterBar renders three buttons: All, Active, Completed.
// The currently selected filter button should look visually different
// (e.g. bold, underlined, different background) so the user knows which is active.

// Props:
//   currentFilter   (string)    — the active filter: 'all' | 'active' | 'completed'
//   onFilterChange  (function)  — called with the new filter string when a button is clicked

// The filter options are defined here so you don't have to repeat the strings manually.
const FILTERS = [
  { value: 'all',       label: 'All' },
  { value: 'active',    label: 'Active' },
  { value: 'completed', label: 'Completed' },
]

export default function FilterBar({ currentFilter, onFilterChange }) {
  return (
    <div className="filter-bar">
      {/* TODO: map over the FILTERS array and render a <button> for each filter.
          Each button should:
            - Have a unique `key` prop (use filter.value).
            - Call onFilterChange(filter.value) when clicked.
            - Apply an 'active' (or similar) CSS class when filter.value === currentFilter,
              so the selected filter is visually highlighted.
          Hint:
            className={`filter-bar__btn ${currentFilter === filter.value ? 'filter-bar__btn--active' : ''}`}
      */}

       {FILTERS.map(f => (
        ////Array-dakı hər element üçün button yaradır.
        <button
          key={f.value}
          className={`filter-bar__btn ${currentFilter === f.value ? 'filter-bar__btn--active' : ''}`}
          onClick={() => onFilterChange(f.value)}
        >
          {f.label}
        </button>
      ))}
    </div>
  )
}
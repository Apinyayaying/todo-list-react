// A "dumb" (presentational) component — it just shows buttons and reports
// clicks back up to the parent. It doesn't hold any state of its own.
const FILTERS = ["all", "active", "completed"];

export default function Filters({ currentFilter, onChange }) {
  return (
    <div className="filters">
      {FILTERS.map((filter) => (
        <button
          key={filter}
          className={filter === currentFilter ? "active" : ""}
          onClick={() => onChange(filter)}
        >
          {filter.charAt(0).toUpperCase() + filter.slice(1)}
        </button>
      ))}
    </div>
  );
}

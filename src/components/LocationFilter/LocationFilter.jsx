import "./LocationFilter.css";

export default function LocationFilter({ types, selected, onChange }) {
  const options = [{ value: "all", label: "All" }, ...types];

  return (
    <div className="location-filter" role="radiogroup" aria-label="Filter locations by type">
      {options.map(({ value, label }) => (
        <label key={value} className="filter-option">
          <input
            type="radio"
            name="location-filter"
            value={value}
            checked={selected === value}
            onChange={() => onChange(value)}
          />
          <span>{label}</span>
        </label>
      ))}
    </div>
  );
}

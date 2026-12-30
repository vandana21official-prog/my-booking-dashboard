import { useRef } from "react";
import { Search, SlidersHorizontal, CalendarDays, X } from "lucide-react";
import "../styles/SearchFilter.css";

function SearchFilter({ exploring, filters, categories, onChange }) {
  const dateInput = useRef(null);
  const statuses = exploring
    ? ["Available", "Fully Booked", "Closed"]
    : ["Upcoming", "Completed", "Cancelled"];

  function openCalendar() {
    const input = dateInput.current;
    if (input.showPicker) input.showPicker();
    else input.focus();
  }

  return (
    <section className="search-filter-section">
      <div className="search-filter-heading">
        <div>
          <h2>{exploring ? "Explore Events" : "Your Events"}</h2>
          <p>{exploring ? "One event a day for the next five days" : "Find and manage all your bookings"}</p>
        </div>
        <span className="filter-title">
          <SlidersHorizontal size={17} />
          Filters
        </span>
      </div>
      <div className="search-filter-controls">
        <label className="search-filter-input">
          <Search size={19} />
          <input
            type="search"
            aria-label="Search by event name"
            placeholder="Search event name..."
            value={filters.search}
            onChange={(e) => onChange("search", e.target.value)}
          />
        </label>
        <select
          className="status-select"
          aria-label="Event category"
          value={filters.category}
          onChange={(e) => onChange("category", e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>{category}</option>
          ))}
        </select>
        <select
          className="status-select"
          aria-label={exploring ? "Event availability" : "Booking status"}
          value={filters.status}
          onChange={(e) => onChange("status", e.target.value)}
        >
          <option value="All">{exploring ? "All events" : "All bookings"}</option>
          {statuses.map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>
        <div className="date-filter">
          <button type="button" aria-label="Open calendar" onClick={openCalendar}>
            <CalendarDays size={18} />
          </button>
          <input
            ref={dateInput}
            type="date"
            aria-label="Event date"
            value={filters.date}
            onChange={(e) => onChange("date", e.target.value)}
          />
          {filters.date && (
            <button
              type="button"
              aria-label="Clear date"
              title="Clear date"
              onClick={() => onChange("date", "")}
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default SearchFilter;


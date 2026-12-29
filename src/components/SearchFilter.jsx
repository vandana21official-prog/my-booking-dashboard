import { Search, SlidersHorizontal, CalendarDays } from "lucide-react";
import "../styles/SearchFilter.css";

function SearchFilter({ search, setSearch, status, setStatus, date, setDate }) {
  return (
    <section className="search-filter-section">
      <div className="search-filter-heading">
        <div>
          <h2>Your Events</h2>
          <p>Find and manage all your bookings</p>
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
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <select
          className="status-select"
          aria-label="Booking status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="All">All bookings</option>
          <option value="Upcoming">Upcoming</option>
          <option value="Completed">Completed</option>
          <option value="Cancelled">Cancelled</option>
        </select>
        <label className="date-filter">
          <CalendarDays size={18} />
          <input
            type="date"
            aria-label="Event date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
        </label>
      </div>
    </section>
  );
}

export default SearchFilter;


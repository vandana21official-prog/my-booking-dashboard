import { useEffect, useRef, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Navbar from "./components/Navbar.jsx";
import Overview from "./components/Overview.jsx";
import SearchFilter from "./components/SearchFilter.jsx";
import BookingCard from "./components/BookingCard.jsx";
import BookingDetails from "./components/BookingDetails.jsx";
import bookingsData from "./data/bookings.js";
import sampleEvents from "./data/sampleEvents.js";
import { bookEvent, getSchedule } from "./utils/availability.js";
import { emptyFilters, filterBookings, getCategories } from "./utils/bookingFilters.js";

const storageKey = "myBookings";
const currentImages = new Map(bookingsData.map(({ bookingId, image }) => [bookingId, image]));
const eventImages = new Map(sampleEvents.map(({ id, image }) => [id, image]));

function loadBookings() {
  try {
    const saved = localStorage.getItem(storageKey) ?? localStorage.getItem("myBookigs");
    const bookings = JSON.parse(saved);
    return Array.isArray(bookings) ? bookings : bookingsData;
  } catch {
    return bookingsData;
  }
}

function App() {
  const [savedBookings, setSavedBookings] = useState(loadBookings);
  const [filters, setFilters] = useState(emptyFilters);
  const [exploring, setExploring] = useState(false);
  const bookingList = useRef(null);
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  // Saved bookings can contain outdated image URLs from an earlier build.
  const bookings = savedBookings.map((booking) => ({
    ...booking,
    image: eventImages.get(booking.eventId) ?? currentImages.get(booking.bookingId) ?? booking.image
  }));
  const selectedBooking = bookings.find((booking) => booking.id === selectedBookingId);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(savedBookings));
    } catch {
      console.warn("Could not save bookings in this browser.");
    }
  }, [savedBookings]);

  const events = exploring ? getSchedule(sampleEvents, bookings) : bookings;
  const filteredBookings = filterBookings(events, filters);

  function updateFilter(name, value) {
    setFilters((previous) => ({ ...previous, [name]: value }));
  }

  function changeView(showExplore) {
    if (exploring === showExplore) return;
    setExploring(showExplore);
    setFilters(emptyFilters);
  }

  function handleBook(event) {
    setSavedBookings((previous) => bookEvent(previous, event));
    changeView(false);
    bookingList.current.scrollIntoView();
  }

  function handleCancelBooking(id) {
    if (!window.confirm("Are you sure you want to cancel this booking?")) return;

    setSavedBookings((previousBookings) =>
      previousBookings.map((booking) =>
        booking.id === id ? { ...booking, status: "Cancelled" } : booking
      )
    );
  }

  return (
    <div className="app-layout">
      <Sidebar exploring={exploring} onViewChange={changeView} />
      <main className="main-content">
        <Navbar search={filters.search} setSearch={(value) => updateFilter("search", value)} />
        <div className="dashboard-content">
          <Overview bookings={bookings} />
          <SearchFilter
            exploring={exploring}
            filters={filters}
            categories={getCategories(events)}
            onChange={updateFilter}
          />
          <div className="booking-list-grid" ref={bookingList}>
            {filteredBookings.length > 0 ? (
              filteredBookings.map((booking) => (
                <BookingCard
                  key={booking.id}
                  booking={booking}
                  onBook={exploring ? handleBook : undefined}
                  onViewDetails={() => setSelectedBookingId(booking.id)}
                />
              ))
            ) : (
              <div className="empty-bookings" role="status">
                <h3>{exploring ? "No events found" : "No bookings found"}</h3>
                <p>Try another event name, category, status or date.</p>
              </div>
            )}
          </div>
        </div>
      </main>
      <BookingDetails
        booking={selectedBooking}
        onClose={() => setSelectedBookingId(null)}
        onCancel={handleCancelBooking}
      />
    </div>
  );
}

export default App;

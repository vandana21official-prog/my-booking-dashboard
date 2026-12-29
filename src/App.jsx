import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar.jsx";
import Navbar from "./components/Navbar.jsx";
import Overview from "./components/Overview.jsx";
import SearchFilter from "./components/SearchFilter.jsx";
import BookingCard from "./components/BookingCard.jsx";
import BookingDetails from "./components/BookingDetails.jsx";
import bookingsData from "./data/bookings.js";

const storageKey = "myBookings";
const currentImages = new Map(bookingsData.map(({ bookingId, image }) => [bookingId, image]));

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
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [date, setDate] = useState("");
  const [selectedBookingId, setSelectedBookingId] = useState(null);
  // Saved bookings can contain outdated image URLs from an earlier build.
  const bookings = savedBookings.map((booking) => ({
    ...booking,
    image: currentImages.get(booking.bookingId) ?? booking.image
  }));
  const selectedBooking = bookings.find((booking) => booking.id === selectedBookingId);

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(savedBookings));
    } catch {
      console.warn("Could not save bookings in this browser.");
    }
  }, [savedBookings]);

  const query = search.trim().toLowerCase();
  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch = booking.eventName.toLowerCase().includes(query);
    const matchesStatus = status === "All" || booking.status === status;
    const matchesDate = !date || booking.date === date;
    return matchesSearch && matchesStatus && matchesDate;
  });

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
      <Sidebar />
      <main className="main-content">
        <Navbar search={search} setSearch={setSearch} />
        <div className="dashboard-content">
          <Overview bookings={bookings} />
          <SearchFilter
            search={search}
            setSearch={setSearch}
            status={status}
            setStatus={setStatus}
            date={date}
            setDate={setDate}
          />
          <div className="booking-list-grid">
            {filteredBookings.length > 0 ? (
              filteredBookings.map((booking) => (
                <BookingCard
                  key={booking.id}
                  booking={booking}
                  onViewDetails={() => setSelectedBookingId(booking.id)}
                />
              ))
            ) : (
              <div className="empty-bookings">
                <h3>No bookings found</h3>
                <p>Try changing your search or filters.</p>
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

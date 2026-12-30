function hasBooking(bookings, event) {
  return bookings.some((book) =>
    book.eventId === event.id && book.date === event.date && book.status !== "Cancelled"
  );
}

export function getSchedule(templates, bookings, today = new Date()) {
  // Use the user's local calendar day. Count whole days in UTC to skip DST offsets.
  const dayMs = 86400000;
  const localDay = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate()) / dayMs;

  return templates.map((_, index) => {
    const day = localDay + index + 1;
    // Tie the event to its date so tomorrow's refresh keeps the same schedule.
    const template = templates[day % templates.length];
    const date = new Date(day * dayMs).toISOString().slice(0, 10);
    const event = { ...template, date, tickets: 1 };
    return hasBooking(bookings, event) ? { ...event, status: "Fully Booked" } : event;
  });
}

export function bookEvent(bookings, event) {
  if (event.status !== "Available" || hasBooking(bookings, event)) return bookings;

  const id = bookings.reduce((max, book) => Math.max(max, Number(book.id) || 0), 0) + 1;
  const booking = {
    ...event,
    eventId: event.id,
    id,
    bookingId: `BK${event.date.slice(0, 4)}${String(id).padStart(3, "0")}`,
    status: "Upcoming"
  };
  return [booking, ...bookings];
}

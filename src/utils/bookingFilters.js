export const emptyFilters = { search: "", category: "", status: "All", date: "" };

export function getCategories(bookings) {
  const categories = new Set(["Music", "Technology", "Food"]);
  for (const book of bookings) {
    if (book.category) categories.add(book.category);
  }
  return [...categories];
}

export function filterBookings(bookings, { search, category, status, date }) {
  const query = search.trim().toLowerCase();
  return bookings.filter((book) =>
    book.eventName.toLowerCase().includes(query) &&
    (!category || book.category === category) &&
    (status === "All" || book.status === status) &&
    (!date || book.date === date)
  );
}

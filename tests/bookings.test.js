import assert from "node:assert/strict";
import test from "node:test";
import { emptyFilters, filterBookings, getCategories } from "../src/utils/bookingFilters.js";
import { bookEvent, getSchedule } from "../src/utils/availability.js";

const concert = {
  id: 1, eventName: "Acoustic Evening", status: "Upcoming", category: "Music", date: "2027-01-15"
};
const bookings = [
  concert,
  { ...concert, id: 2, eventName: "Live Jazz" },
  { ...concert, id: 3, category: "Theatre" },
  { ...concert, id: 4, status: "Cancelled" },
  { ...concert, id: 5, date: "2027-01-16" }
];

test("category choices include the defaults and unique saved categories", () => {
  assert.deepEqual(getCategories([]), ["Music", "Technology", "Food"]);
  assert.deepEqual(getCategories([...bookings, {}]), ["Music", "Technology", "Food", "Theatre"]);
});

test("each filter must match and clearing the date preserves the other criteria", () => {
  const filters = { search: "  COUSTIC  ", status: "Upcoming", category: "Music", date: "2027-01-15" };
  assert.deepEqual(filterBookings(bookings, emptyFilters), bookings);
  assert.deepEqual(filterBookings(bookings, filters), [concert]);
  assert.deepEqual(filterBookings(bookings, { ...filters, date: "" }), [concert, bookings[4]]);
  assert.deepEqual(filterBookings(bookings, { ...filters, date: "2027-01-17" }), []);
});

const templates = ["Available", "Closed", "Fully Booked", "Available", "Available"]
  .map((status, id) => ({ id: String(id), status, eventName: "Event " + id }));
const today = new Date(2026, 11, 30, 0, 15);
const events = getSchedule(templates, [], today);
const available = events.find((event) => event.status === "Available");

test("the five dates start tomorrow and the same dates keep their events after midnight", () => {
  assert.deepEqual(events.map((event) => event.date), [
    "2026-12-31", "2027-01-01", "2027-01-02", "2027-01-03", "2027-01-04"
  ]);
  const nextDay = getSchedule(templates, [], new Date(2026, 11, 31, 23, 30));
  assert.deepEqual(events.slice(1), nextDay.slice(0, 4));
});

test("a closed or fully booked event cannot create a booking", () => {
  for (const event of events.filter((event) => event.status !== "Available")) {
    assert.equal(bookEvent(bookings, event), bookings);
  }
});

test("a saved reservation consumes the slot, even if Book Now is clicked twice", () => {
  const saved = bookEvent(bookings, available);
  assert.equal(saved[0].status, "Upcoming");
  assert.equal(saved[0].date, available.date);
  assert.equal(saved[0].tickets, 1);
  assert.deepEqual(saved.slice(1), bookings);
  assert.equal(bookEvent(saved, available), saved);
  const restored = JSON.parse(JSON.stringify(saved));
  const schedule = getSchedule(templates, restored, today);
  assert.equal(schedule.find((event) => event.date === available.date).status, "Fully Booked");
  const later = { ...available, date: "2027-01-21" };
  assert.equal(bookEvent(saved, later).length, saved.length + 1);
});

test("cancelling reopens the slot and rebooking keeps a separate history entry", () => {
  const [booking] = bookEvent([], available);
  const cancelled = { ...booking, status: "Cancelled" };
  const reopened = getSchedule(templates, [cancelled], today).find((event) => event.date === available.date);
  assert.equal(reopened.status, "Available");
  const [newBooking, previous] = bookEvent([cancelled], reopened);
  assert.notEqual(newBooking.id, previous.id);
  assert.notEqual(newBooking.bookingId, previous.bookingId);
  assert.equal(previous.status, "Cancelled");
});

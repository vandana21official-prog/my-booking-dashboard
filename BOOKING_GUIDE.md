# How the booking dashboard works

Run `npm run dev` and open the local address printed by Vite. Use the steps below to trace one change at a time. If you are following along in a fresh checkout, install the locked dependencies with `npm ci` first.

## 1. Add a category to the existing filters

Start with [src/data/bookings.js](src/data/bookings.js). Each saved booking already has an event name, a category, a status and an ISO date. Keep those fields and the original four bookings.

In [src/utils/bookingFilters.js](src/utils/bookingFilters.js), read `getCategories`. A `Set` starts with Music, Technology and Food. Adding each `book.category` keeps a single option for each category. Use the whole current list for these options so selecting Music doesn't make Technology disappear.

In [src/App.jsx](src/App.jsx), find `useState(emptyFilters)`. Both search boxes and all three other inputs use this state. To change only the field the user edited, copy the previous values first.

```js
setFilters((previous) => ({ ...previous, [name]: value }));
```

In [src/components/SearchFilter.jsx](src/components/SearchFilter.jsx), follow the category dropdown's `value` and `onChange`. The empty string means **All Categories**. Each option from `categories.map` has the same value as the saved category.

**Try it.** Select Technology. With the original data, you should see Tech Summit 2026 and AI & Future Tech.

## 2. Select and clear a date

In [SearchFilter.jsx](src/components/SearchFilter.jsx), keep the native date input. Its value is a string such as `2027-01-20`, even when your browser displays a different format. Compare this value directly with `book.date` to avoid a timezone conversion.

The calendar button uses `useRef` to call the input's `showPicker()` when available. The input remains usable directly. The **×** button calls `onChange("date", "")`. Only the date changes.

In [src/styles/SearchFilter.css](src/styles/SearchFilter.css), both dropdowns share the original control styles. The search box takes its own row when space is limited and the other controls wrap.

## 3. Combine the four checks

Read `filterBookings` in [bookingFilters.js](src/utils/bookingFilters.js). The four checks use `&&`, so every active filter must match. The search trims spaces and ignores letter case. An empty category, **All bookings** or an empty date lets that field pass.

```js
const query = search.trim().toLowerCase();
return bookings.filter((book) =>
  book.eventName.toLowerCase().includes(query) &&
  (!category || book.category === category) &&
  (status === "All" || book.status === status) &&
  (!date || book.date === date)
);
```

For example, if `category` is empty, `!category` is true and the category check passes for every card. If you select Music, only `book.category === "Music"` passes that check.

[App.jsx](src/App.jsx) maps only the matches into cards and shows **No bookings found** for zero matches. The overview continues to count every saved reservation. Filtering never writes a smaller list to storage.

**Try it.** Keep Technology, choose Upcoming, type `summit` in either search box and select 20 January 2027. You should see one card. Change the day to 15 January to see the empty state. Clear the date and the same summit should return.

## 4. Show five sample days

In [src/components/Sidebar.jsx](src/components/Sidebar.jsx), **My Events** and **Explore Events** switch the list displayed by [App.jsx](src/App.jsx). Switching views resets the filters because each list uses different statuses. [src/styles/Sidebar.css](src/styles/Sidebar.css) keeps the two buttons styled like the existing menu items.

[src/data/sampleEvents.js](src/data/sampleEvents.js) holds five reusable event definitions. In [src/utils/availability.js](src/utils/availability.js), `getSchedule` starts with the browser's local calendar date and builds one day per definition, beginning tomorrow. Whole UTC days keep the calculation stable across daylight saving changes. Taking the day number modulo five keeps the same event on a given date as the window moves forward.

**Try it.** Open Explore Events. You should see five consecutive dates and a new Design option. Set the date to one of those days. Only that day's event should remain.

## 5. Book, reload and cancel

In [src/components/BookingCard.jsx](src/components/BookingCard.jsx), the optional `onBook` callback switches the action from **View Details** to **Book Now**. A native disabled button blocks unavailable events. [src/styles/BookingCard.css](src/styles/BookingCard.css) reuses the dashboard's badge colours.

```jsx
disabled={Boolean(onBook) && booking.status !== "Available"}
```

The first check matters because an existing reservation has a status such as Upcoming. Its **View Details** button must stay enabled. Try the Fully Booked and Closed options in Explore Events and confirm that neither allows a booking.

Follow `handleBook` in [App.jsx](src/App.jsx) into `bookEvent` in [availability.js](src/utils/availability.js). The handler passes the latest saved list into the update.

```js
setSavedBookings((previous) => bookEvent(previous, event));
```

The helper checks availability again and rejects a second active booking for the same event ID and date. Each available sample has one ticket. A new booking gets its own IDs and an Upcoming status. It appears first in My Events. The existing saving effect writes the full list to `myBookings` and still reads the older `myBookigs` key. The image lookup uses the current build's assets for saved events.

**Try it.** Book Product Design Forum. Reload the page and filter My Events by Design. Open View Details to check the ticket and invoice. Explore Events should now show Fully Booked for that day. Cancel the reservation in My Events. The cancelled record stays in your history and the slot opens again.

These demo reservations belong to this browser and site. Shared inventory across devices would require a booking service.

## 6. Check your changes

Run these commands from the project root.

```sh
node --test
npm run lint
npm run build
```

[tests/bookings.test.js](tests/bookings.test.js) exercises the filter and reservation helpers. For a layout check, repeat the steps above at 390, 768 and 1440 pixels wide. The booking grid should show one, two and three columns respectively. On narrow screens, scroll the existing top menu sideways to reach Explore Events.

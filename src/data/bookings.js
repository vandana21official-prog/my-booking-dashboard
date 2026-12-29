import concertImage from "../assets/image2.png";
import summitImage from "../assets/image 3.png";
import festivalImage from "../assets/images  4.png";
import aiImage from "../assets/image 5.png";

const bookings = [
  {
    id: 1,
    bookingId: "BK2026001",
    eventName: "Music Concert 2026",
    category: "Music",
    date: "2027-01-15",
    time: "6:30 PM",
    location: "Bangalore Palace",
    tickets: 2,
    amount: 2500,
    status: "Upcoming",
    image: concertImage
  },
  {
    id: 2,
    bookingId: "BK2026002",
    eventName: "Tech Summit 2026",
    category: "Technology",
    date: "2027-01-20",
    time: "10:00 AM",
    location: "Bangalore International Centre",
    tickets: 1,
    amount: 1500,
    status: "Upcoming",
    image: summitImage
  },
  {
    id: 3,
    bookingId: "BK2026003",
    eventName: "Food Festival",
    category: "Food",
    date: "2026-12-10",
    time: "12:00 PM",
    location: "Palace Grounds, Bengaluru",
    tickets: 3,
    amount: 1800,
    status: "Completed",
    image: festivalImage
  },
  {
    id: 4,
    bookingId: "BK2026004",
    eventName: "AI & Future Tech",
    category: "Technology",
    date: "2026-12-05",
    time: "11:00 AM",
    location: "Manyata Tech Park, Bengaluru",
    tickets: 1,
    amount: 1000,
    status: "Cancelled",
    image: aiImage
  }
];

export default bookings;

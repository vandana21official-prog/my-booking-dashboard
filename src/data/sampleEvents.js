import concertImage from "../assets/image2.png";
import summitImage from "../assets/image 3.png";
import festivalImage from "../assets/images  4.png";
import aiImage from "../assets/image 5.png";

const sampleEvents = [
  {
    id: "acoustic",
    eventName: "Acoustic Evening",
    category: "Music",
    time: "6:30 PM",
    location: "Bangalore Palace",
    amount: 900,
    status: "Available",
    image: concertImage
  },
  {
    id: "web",
    eventName: "Web Developer Meetup",
    category: "Technology",
    time: "10:00 AM",
    location: "Bangalore International Centre",
    amount: 500,
    status: "Fully Booked",
    image: summitImage
  },
  {
    id: "food",
    eventName: "Street Food Walk",
    category: "Food",
    time: "5:00 PM",
    location: "Palace Grounds, Bengaluru",
    amount: 600,
    status: "Available",
    image: festivalImage
  },
  {
    id: "ai",
    eventName: "AI Workshop",
    category: "Technology",
    time: "11:00 AM",
    location: "Manyata Tech Park, Bengaluru",
    amount: 1000,
    status: "Closed",
    image: aiImage
  },
  {
    id: "design",
    eventName: "Product Design Forum",
    category: "Design",
    time: "2:00 PM",
    location: "Bangalore International Centre",
    amount: 750,
    status: "Available",
    image: summitImage
  }
];

export default sampleEvents;

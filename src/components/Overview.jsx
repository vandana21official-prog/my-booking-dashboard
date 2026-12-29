import { Ticket, CalendarClock, CheckCircle, XCircle } from "lucide-react";
import "../styles/Overview.css";

function Overview({ bookings }) {
  const countByStatus = (status) =>
    bookings.filter((booking) => booking.status === status).length;

  const cards = [
    {
      title: "Total Bookings",
      count: bookings.length,
      icon: <Ticket size={24} />,
      color: "purple",
      description: "All your reservations"
    },
    {
      title: "Upcoming Bookings",
      count: countByStatus("Upcoming"),
      icon: <CalendarClock size={24} />,
      color: "pink",
      description: "Events coming up"
    },
    {
      title: "Completed Bookings",
      count: countByStatus("Completed"),
      icon: <CheckCircle size={24} />,
      color: "green",
      description: "Events you attended"
    },
    {
      title: "Cancelled Bookings",
      count: countByStatus("Cancelled"),
      icon: <XCircle size={24} />,
      color: "orange",
      description: "Cancelled reservations"
    }
  ];

  return (
    <section className="overview-section">
      <div className="overview-heading">
        <h2>Booking Overview</h2>
        <p>Your booking activity at a glance</p>
      </div>
      <div className="overview-grid">
        {cards.map((card) => (
          <div className={`overview-card ${card.color}`} key={card.title}>
            <div className="overview-card-top">
              <div className="overview-icon">{card.icon}</div>
              <span className="overview-label">{card.title}</span>
            </div>
            <h3>{card.count}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Overview;

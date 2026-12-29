import {
    MapPin,
    CalendarDays,
    Clock,
    Ticket,
    ArrowUpRight
} from "lucide-react";
import "../styles/BookingCard.css";
function BookingCard({booking,onViewDetails}){
    return(
        <div className="booking-card">
            <div className="booking-image">
                <img src={booking.image}
                alt={booking.eventName}/>
                <span className={`booking-status ${booking.status.toLowerCase()}`}>{booking.status}</span>
            </div>
            <div className="booking-content">
                <span className="booking-category">
                    {booking.category}
                </span>
                <h3>{booking.eventName}</h3>
                <div className="booking-info">
                    <p>
                        <CalendarDays size={16}/>
                        {booking.date}
                    </p>
                    <p>
                        <Clock size={16}/>
                        {booking.time}
                    </p>
                    <p>
                        <MapPin size={16}/>
                        {booking.location}

                    </p>
                    <p>
                        <Ticket size={16}/>
                        {booking.tickets} {booking.tickets === 1 ? "Ticket" : "Tickets"}
                    </p>
                </div>
                <div className="booking-footer">
                    <div>
                        <span>Booking ID</span>
                        <h4>{booking.bookingId}</h4>
                    </div>
                    <div className="booking-price">
                        <span>Total amount</span>
                        <h4>₹{booking.amount.toLocaleString("en-IN")}</h4>
                    </div>
                </div>
                <button className="view-booking-btn" onClick={onViewDetails}>
                    View Details
                    <ArrowUpRight size={17}/>
                </button>
            </div>
        </div>
    );
}
export default BookingCard;

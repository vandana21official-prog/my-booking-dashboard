import {
    MapPin,
    CalendarDays,
    Clock,
    Ticket,
    ArrowUpRight
} from "lucide-react";
import "../styles/BookingCard.css";
function BookingCard({booking, onViewDetails, onBook}){
    const statusClass = booking.status.toLowerCase().replaceAll(" ", "-");
    return(
        <div className="booking-card">
            <div className="booking-image">
                <img src={booking.image}
                alt={booking.eventName}/>
                <span className={`booking-status ${statusClass}`}>{booking.status}</span>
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
                    {!onBook && (
                        <div>
                            <span>Booking ID</span>
                            <h4>{booking.bookingId}</h4>
                        </div>
                    )}
                    <div className="booking-price">
                        <span>Total amount</span>
                        <h4>₹{booking.amount.toLocaleString("en-IN")}</h4>
                    </div>
                </div>
                <button
                    type="button"
                    className="view-booking-btn"
                    disabled={Boolean(onBook) && booking.status !== "Available"}
                    onClick={onBook ? () => onBook(booking) : onViewDetails}
                >
                    {onBook ? "Book Now" : "View Details"}
                    <ArrowUpRight size={17}/>
                </button>
            </div>
        </div>
    );
}
export default BookingCard;

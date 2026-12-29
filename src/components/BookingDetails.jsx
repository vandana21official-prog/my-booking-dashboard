
import {
  X,
  MapPin,
  Ticket,
  Download,
  CreditCard,
  QrCode,
  XCircle
} from "lucide-react";
import "../styles/BookingDetails.css";
function BookingDetails({
  booking,
  onClose,
  onCancel
}) {
  if (!booking) {
    return null;
  }
  const downloadFile = (type) => {
    const content = `
MY BOOKINGS - ${type === "invoice" ? "INVOICE" : "EVENT TICKET"}
Event: ${booking.eventName}
Booking ID: ${booking.bookingId}
Date: ${booking.date}
Time: ${booking.time}
Location: ${booking.location}
Tickets: ${booking.tickets}
Amount: Rs. ${booking.amount}
Status: ${booking.status}
`;
    const file = new Blob([content], {
      type: "text/plain"
    });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${booking.bookingId}-${type}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };
  return (
    <div className="booking-modal-overlay">
      <div className="booking-details-modal">
        <div className="details-header">
          <div>
            <h2>Booking Details</h2>
            <p>Your event reservation information</p>
          </div>
          <button
            className="close-details"
            aria-label="Close booking details"
            onClick={onClose}
          >
            <X size={22} />
          </button>
        </div>
        <div className="details-event">
          <img
            src={booking.image}
            alt={booking.eventName}
          />
          <div className="details-event-info">
            <span className="details-category">
              {booking.category}
            </span>
            <h3>{booking.eventName}</h3>
            <span className={`booking-status ${booking.status.toLowerCase()}`}>
              {booking.status}
            </span>
          </div>
        </div>
        <div className="details-section">
          <h3>
            <Ticket size={19} />
            Ticket Information
          </h3>
          <div className="details-grid">
            <div>
              <span>Booking ID</span>
              <strong>{booking.bookingId}</strong>
            </div>
            <div>
              <span>Number of Tickets</span>
              <strong>{booking.tickets}</strong>
            </div>
            <div>
              <span>Event Date</span>
              <strong>{booking.date}</strong>
            </div>
            <div>
              <span>Event Time</span>
              <strong>{booking.time}</strong>
            </div>
          </div>
          <div className="details-location">
            <MapPin size={18} />
            {booking.location}
          </div>
        </div>
        <div className="details-section">
          <h3>
            <CreditCard size={19} />
            Payment Details
          </h3>
          <div className="payment-row">
            <span>Ticket Amount</span>
            <strong>₹{booking.amount.toLocaleString("en-IN")}</strong>
          </div>
          <div className="payment-row total-payment">
            <span>Total Amount</span>
            <strong>₹{booking.amount.toLocaleString("en-IN")}</strong>
          </div>
        </div>
        <div className="qr-ticket">
          <QrCode size={25} />
          <h3>Your Entry Ticket</h3>
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(booking.bookingId)}`}
            alt="Booking QR Code"
          />
          <p>Booking ID: {booking.bookingId}</p>
          <small>Show this QR code at the event entrance.</small>
        </div>
        <div className="details-actions">
          <button
            className="download-ticket"
            onClick={() => downloadFile("ticket")}
          >
            <Download size={17} />
            Download Ticket
          </button>
          <button
            className="download-invoice"
            onClick={() => downloadFile("invoice")}
          >
            <Download size={17} />
            Download Invoice
          </button>
        </div>
        {booking.status === "Upcoming" && (
          <button
            className="cancel-booking-btn"
            onClick={() => onCancel(booking.id)}
          >
            <XCircle size={18} />
            Cancel Booking
          </button>
        )}
      </div>
    </div>
  );
}
export default BookingDetails;

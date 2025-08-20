import React from "react";

export default function Summary({ seats, pricePerSeat, confirmed, confirmBooking }) {
  const selectedSeats = seats.filter((s) => s.selected);
  const total = selectedSeats.length * pricePerSeat;

  return (
    <div style={{ border: "2px solid black", padding: "10px", marginTop: "20px" }}>
      <h2>🎟 Booking Summary</h2>
      {selectedSeats.length === 0 ? (
        <p>No seats selected.</p>
      ) : (
        <ul>
          {selectedSeats.map((s) => (
            <li key={s.id}>{s.label}</li>
          ))}
        </ul>
      )}
      <h3>Total: ₹{total}</h3>
      {confirmed ? (
        <h2 style={{ color: "green" }}>✅ Booking Confirmed!</h2>
      ) : (
        <button onClick={confirmBooking} disabled={selectedSeats.length === 0}>
          Confirm Booking
        </button>
      )}
    </div>
  );
}

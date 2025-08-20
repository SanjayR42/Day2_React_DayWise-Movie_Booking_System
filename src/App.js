import React, { useState } from "react";
import SeatSelector from "./components/SeatSelector";
import Summary from "./components/Summary";

export default function App() {
  const pricePerSeat = 150;
  const [seats, setSeats] = useState(
    Array.from({ length: 15 }, (_, i) => ({
      id: i + 1,
      label: `S${i + 1}`,
      selected: false,
    }))
  );

  const [confirmed, setConfirmed] = useState(false);
  const toggleSeat = (id) => {
    setSeats((prevSeats) =>
      prevSeats.map((s) =>
        s.id === id ? { ...s, selected: !s.selected } : s
      )
    );
    setConfirmed(false); 
  };

  const confirmBooking = () => {
    setConfirmed(true);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>🎬 Movie Ticket Booking</h1>
      <h2>Price per seat: ₹{pricePerSeat}</h2>

      <SeatSelector seats={seats} toggleSeat={toggleSeat} />
      <Summary
        seats={seats}
        pricePerSeat={pricePerSeat}
        confirmed={confirmed}
        confirmBooking={confirmBooking}
      />
    </div>
  );
}

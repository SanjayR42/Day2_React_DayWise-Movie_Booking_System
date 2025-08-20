import React from "react";

export default function SeatSelector({ seats, toggleSeat }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 60px)", gap: "10px", marginTop: "20px" }}>
      {seats.map((seat) => (
        <button
          key={seat.id}
          onClick={() => toggleSeat(seat.id)}
          style={{
            padding: "10px",
            backgroundColor: seat.selected ? "green" : "lightgray",
            color: "white",
            border: "none",
            borderRadius: "5px",
          }}
        >
          {seat.label}
        </button>
      ))}
    </div>
  );
}

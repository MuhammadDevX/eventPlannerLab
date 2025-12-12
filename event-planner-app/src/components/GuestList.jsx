import { useState } from "react";
import GuestItem from "./GuestItem";
import "./GuestList.css";

function GuestList({ guests, onUpdateGuest, onRemoveGuest, searchTerm }) {
  const filteredGuests = guests.filter(
    (guest) =>
      guest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      guest.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const confirmedCount = filteredGuests.filter((g) => g.confirmed).length;
  const rsvpCount = filteredGuests.filter((g) => g.rsvp).length;

  if (filteredGuests.length === 0) {
    return (
      <div className="guest-list-container">
        <div className="empty-state">
          <div className="empty-icon">🎉</div>
          <h3>No guests {searchTerm ? "found" : "yet"}</h3>
          <p>
            {searchTerm
              ? "Try adjusting your search"
              : "Start by adding your first guest above!"}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="guest-list-container">
      <div className="stats-container">
        <div className="stat-card total">
          <div className="stat-icon">👥</div>
          <div className="stat-content">
            <h3>{filteredGuests.length}</h3>
            <p>Total Guests</p>
          </div>
        </div>
        <div className="stat-card confirmed">
          <div className="stat-icon">✓</div>
          <div className="stat-content">
            <h3>{confirmedCount}</h3>
            <p>Confirmed</p>
          </div>
        </div>
        <div className="stat-card rsvp">
          <div className="stat-icon">📨</div>
          <div className="stat-content">
            <h3>{rsvpCount}</h3>
            <p>RSVP'd</p>
          </div>
        </div>
        <div className="stat-card pending">
          <div className="stat-icon">⏳</div>
          <div className="stat-content">
            <h3>{filteredGuests.length - confirmedCount}</h3>
            <p>Pending</p>
          </div>
        </div>
      </div>

      <div className="guests-grid">
        {filteredGuests.map((guest) => (
          <GuestItem
            key={guest.id}
            guest={guest}
            onUpdateGuest={onUpdateGuest}
            onRemoveGuest={onRemoveGuest}
          />
        ))}
      </div>
    </div>
  );
}

export default GuestList;

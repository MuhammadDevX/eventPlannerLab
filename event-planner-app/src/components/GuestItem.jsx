import { useState, useEffect } from "react";
import "./GuestItem.css";

function GuestItem({ guest, onUpdateGuest, onRemoveGuest }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(guest.name);
  const [editEmail, setEditEmail] = useState(guest.email);

  useEffect(() => {
    console.log(`Guest ${guest.name} RSVP status changed to:`, guest.rsvp);
  }, [guest.rsvp, guest.name]);

  const handleConfirmToggle = () => {
    onUpdateGuest(guest.id, { confirmed: !guest.confirmed });
  };

  const handleRsvpToggle = () => {
    console.log("Before toggle - RSVP:", guest.rsvp);
    onUpdateGuest(guest.id, { rsvp: !guest.rsvp });
    // Note: State doesn't update immediately - this demonstrates batching
    console.log("After toggle (still old value):", guest.rsvp);
  };

  const handleEditSave = () => {
    if (editName.trim() && editEmail.trim()) {
      onUpdateGuest(guest.id, {
        name: editName.trim(),
        email: editEmail.trim(),
      });
      setIsEditing(false);
    }
  };

  const handleEditCancel = () => {
    setEditName(guest.name);
    setEditEmail(guest.email);
    setIsEditing(false);
  };

  return (
    <div className={`guest-item ${guest.confirmed ? "confirmed" : ""}`}>
      <div className="guest-header">
        <div className="status-badges">
          {guest.confirmed && (
            <span className="badge badge-confirmed">✓ Confirmed</span>
          )}
          {guest.rsvp && <span className="badge badge-rsvp">📨 RSVP'd</span>}
        </div>
        <button
          onClick={() => onRemoveGuest(guest.id)}
          className="btn-remove"
          title="Remove guest"
        >
          ✕
        </button>
      </div>

      {isEditing ? (
        <div className="edit-mode">
          <input
            type="text"
            value={editName}
            onChange={(e) => setEditName(e.target.value)}
            placeholder="Name"
            className="edit-input"
          />
          <input
            type="email"
            value={editEmail}
            onChange={(e) => setEditEmail(e.target.value)}
            placeholder="Email"
            className="edit-input"
          />
          <div className="edit-actions">
            <button onClick={handleEditSave} className="btn-save">
              Save
            </button>
            <button onClick={handleEditCancel} className="btn-cancel">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="guest-info">
          <h3>{guest.name}</h3>
          <p>{guest.email}</p>
        </div>
      )}

      <div className="guest-actions">
        <button
          onClick={handleConfirmToggle}
          className={`btn-action ${
            guest.confirmed ? "btn-confirmed" : "btn-confirm"
          }`}
        >
          {guest.confirmed ? "✓ Confirmed" : "Confirm"}
        </button>
        <button
          onClick={handleRsvpToggle}
          className={`btn-action ${
            guest.rsvp ? "btn-rsvp-active" : "btn-rsvp"
          }`}
        >
          {guest.rsvp ? "📨 RSVP'd" : "RSVP"}
        </button>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="btn-action btn-edit"
          >
            ✏️ Edit
          </button>
        )}
      </div>
    </div>
  );
}

export default GuestItem;

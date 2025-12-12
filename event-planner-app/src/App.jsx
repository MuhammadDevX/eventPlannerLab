import { useState, useEffect } from "react";
import GuestForm from "./components/GuestForm";
import GuestList from "./components/GuestList";
import SearchBar from "./components/SearchBar";
import "./App.css";

function App() {
  const [guests, setGuests] = useState(() => {
    // Load guests from localStorage on initial render
    const savedGuests = localStorage.getItem("eventPlannerGuests");
    return savedGuests ? JSON.parse(savedGuests) : [];
  });
  const [searchTerm, setSearchTerm] = useState("");

  // Save guests to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem("eventPlannerGuests", JSON.stringify(guests));
  }, [guests]);

  const handleAddGuest = (guestData) => {
    const newGuest = {
      id: Date.now(),
      ...guestData,
      confirmed: false,
      rsvp: false,
    };

    setGuests((prevGuests) => [...prevGuests, newGuest]);
    console.log("Guest added:", newGuest);
  };

  const handleUpdateGuest = (id, updates) => {
    setGuests((prevGuests) =>
      prevGuests.map((guest) =>
        guest.id === id ? { ...guest, ...updates } : guest
      )
    );
  };

  const handleRemoveGuest = (id) => {
    setGuests((prevGuests) => prevGuests.filter((guest) => guest.id !== id));
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🎉 Event Planner</h1>
          <p>Manage your event guests with ease</p>
        </div>
      </header>

      <main className="app-main">
        <GuestForm onAddGuest={handleAddGuest} />
        <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        <GuestList
          guests={guests}
          onUpdateGuest={handleUpdateGuest}
          onRemoveGuest={handleRemoveGuest}
          searchTerm={searchTerm}
        />
      </main>

      <footer className="app-footer">
        <p>© 2025 Event Planner | Built with React & Vite</p>
      </footer>
    </div>
  );
}

export default App;

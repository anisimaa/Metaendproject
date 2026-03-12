import "./Main.css";
import { useState } from "react";

function Main() {
  const [date, setDate] = useState(""); // Ei oletusarvoa
  const [time, setTime] = useState("17:00"); // Oletusarvo ensimmäinen aika
  const [guests, setGuests] = useState(1);  // Oletusarvo 1
  const [occasion, setOccasion] = useState("Birthday"); // Oletusarvo Birthday

  const [availableTimes] = useState([
    "17:00","18:00","19:00","20:00","21:00","22:00"
  ]);

  // Popup state
  const [popup, setPopup] = useState({ visible: false, message: "", success: false });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Vain tyhjät kentät aiheuttavat virheen
    if (!date) {
      setPopup({ visible: true, message: "Please choose a date.", success: false });
      return;
    }

    if (!time) {
      setPopup({ visible: true, message: "Please choose a time.", success: false });
      return;
    }

    if (!guests || guests < 1) {
      setPopup({ visible: true, message: "Please enter a valid number of guests.", success: false });
      return;
    }

    // Onnistunut varaus
    setPopup({ 
      visible: true, 
      message: `Reservation successful for ${guests} guests on ${date} at ${time} (${occasion})!`,
      success: true 
    });

    // Tyhjennä vain date, muut pysyvät oletusarvoissaan
    setDate("");
  };

  const closePopup = () => setPopup({ ...popup, visible: false });

  return (
    <main>
      <section id="about">
        <h2>About Little Lemon</h2>
        <p>
          Experience the vibrant flavors of the Mediterranean at Little Lemon, 
          where fresh ingredients, handcrafted dishes, and a cozy atmosphere 
          come together to create a memorable dining experience. 
          Join us for a taste of tradition and a touch of modern flair!
        </p>
      </section>

      <section id="book">
        <h2>Book</h2>
        <div>
          <form onSubmit={handleSubmit} style={{ display: "grid", maxWidth: "250px", gap: "15px" }}>
            
            <label htmlFor="res-date">Choose date</label>
            <input
              type="date"
              id="res-date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <label htmlFor="res-time">Choose time</label>
            <select
              id="res-time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            >
              {availableTimes.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>

            <label htmlFor="guests">Number of guests</label>
            <input
              type="number"
              id="guests"
              min="1"
              max="10"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            />

            <label htmlFor="occasion">Occasion</label>
            <select
              id="occasion"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
            >
              <option value="Birthday">Birthday</option>
              <option value="Anniversary">Anniversary</option>
            </select>

            <input type="submit" value="Make Your reservation" />
          </form>
        </div>

        {/* Popup */}
        {popup.visible && (
          <div className="popup-overlay" onClick={closePopup}>
            <div className={`popup ${popup.success ? "success" : "error"}`} onClick={(e) => e.stopPropagation()}>
              <p>{popup.message}</p>
              <button onClick={closePopup}>Close</button>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default Main;
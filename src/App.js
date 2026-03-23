import React, { useState, useRef } from "react";
import "./App.css";

function App() {
  const [seconds, setSeconds] = useState("");
  const [timeLeft, setTimeLeft] = useState(0);
  const intervalRef = useRef(null);

  const startTimer = () => {
    if (!seconds || seconds <= 0) {
      alert("Enter valid seconds");
      return;
    }

    clearInterval(intervalRef.current);

    let time = parseInt(seconds);
    setTimeLeft(time);

    intervalRef.current = setInterval(() => {
      time--;

      setTimeLeft(time);

      if (time <= 0) {
        clearInterval(intervalRef.current);
      }
    }, 1000);
  };

  return (
    <div className="container">
      <div className="card">
        <h2>⏳ Countdown Timer</h2>

        <input
          type="number"
          placeholder="Enter seconds"
          value={seconds}
          onChange={(e) => setSeconds(e.target.value)}
        />

        <button onClick={startTimer}>Start</button>

        <div
          className="timer"
          style={{ color: timeLeft <= 5 && timeLeft > 0 ? "red" : "#ff4b2b" }}
        >
          {timeLeft === 0 ? "⏰ Time's Up!" : timeLeft}
        </div>
      </div>
    </div>
  );
}

export default App;
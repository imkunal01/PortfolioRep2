import React, { useEffect, useState } from 'react';
import './clock.css';

function Clock() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  const hour = time.getHours();
  const minute = time.getMinutes();
  const second = time.getSeconds();

  const hourDeg = (hour % 12) * 30 + minute * 0.5;
  const minuteDeg = minute * 6 + second * 0.1;
  const secondDeg = second * 6;

  // Generate clock numbers (1–12)
  const clockNumbers = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className="clock-container">
      <div className="clock">
        <div className="numbers">
          {clockNumbers.map((num) => {
            const angle = (num - 3) * 30; // rotate -90 deg so 12 is on top
            const radius = 105; // radius from center to place numbers
            const x = radius * Math.cos((angle * Math.PI) / 180);
            const y = radius * Math.sin((angle * Math.PI) / 180);
            return (
              <div
                key={num}
                className="number"
                style={{ transform: `translate(${x}px, ${y}px)` }}
              >
                {num}
              </div>
            );
          })}
        </div>

        <div className="hand hour" style={{ transform: `rotate(${hourDeg}deg)` }}></div>
        <div className="hand minute" style={{ transform: `rotate(${minuteDeg}deg)` }}></div>
        <div className="hand second" style={{ transform: `rotate(${secondDeg}deg)` }}></div>
        <div className="center-dot"></div>
      </div>
      <div className="digital-time">{time.toLocaleTimeString()}</div>
    </div>
  );
}

export default Clock;

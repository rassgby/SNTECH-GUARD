"use client";

import { useEffect, useState } from "react";

export default function StatusBar() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const h = String(now.getHours()).padStart(2, "0");
      const m = String(now.getMinutes()).padStart(2, "0");
      const s = String(now.getSeconds()).padStart(2, "0");
      setTime(`${h}:${m}:${s}`);
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="status-bar">
      <div className="group">
        <span className="live">
          <span className="status-dot"></span>Disponible · En ligne
        </span>
        <span>SNTECH GUARD · 2026</span>
      </div>
      <div className="group">
        <span>Dakar, Sénégal</span>
        <span className="time-display">{time}</span>
      </div>
    </div>
  );
}

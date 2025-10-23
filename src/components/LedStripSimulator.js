// src/components/LedStripSimulator.js
import React, { useEffect, useState } from 'react';

const LED_COUNT = 30;

export default function LedStripSimulator({ schedule }) {
  const [currentColor, setCurrentColor] = useState('#000000');

  useEffect(() => {
    if (schedule.length === 0) {
      setCurrentColor('#000000');
      return;
    }

    const interval = setInterval(() => {
      const now = new Date();
      let activeColor = '#000000';

      for (const entry of schedule) {
        const [hours, minutes] = entry.time.split(':').map(Number);
        const scheduledTime = new Date();
        scheduledTime.setHours(hours, minutes, 0, 0);

        // Allow ±15 seconds tolerance
        const diffMs = Math.abs(now - scheduledTime);
        if (diffMs < 15000) {
          activeColor = entry.color;
          break;
        }
      }

      setCurrentColor(activeColor);
    }, 1000);

    return () => clearInterval(interval);
  }, [schedule]);

  return (
    <div style={{ marginTop: '20px' }}>
      <h3>LED Strip Simulation ({LED_COUNT} LEDs)</h3>
      <div
        style={{
          display: 'flex',
          gap: '1px',
          width: '100%',
          height: '40px',
          backgroundColor: '#222',
          padding: '2px',
          borderRadius: '4px'
        }}
      >
        {Array(LED_COUNT).fill().map((_, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              backgroundColor: currentColor,
              borderRadius: '2px'
            }}
          />
        ))}
      </div>
    </div>
  );
}
// src/components/Scheduler.
// src/App.js
import React, { useState } from 'react';
import Scheduler from './components/Scheduler';
import LedStripSimulator from './components/LedStripSimulator';
import ScheduleList from './components/ScheduleList';

function App() {
  const [schedule, setSchedule] = useState([]);

  // ✅ Correctly defined function to add entries
  const handleAddEntry = (entry) => {
    setSchedule(prevSchedule => [...prevSchedule, entry]);
  };

  const downloadSchedule = () => {
    const dataStr = JSON.stringify(schedule, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const link = document.createElement('a');
    link.href = dataUri;
    link.download = 'led_schedule.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <h1>Arduino LED Strip Colour Scheduler (Simulation)</h1>
      <p>
        This is a <strong>browser-based simulation only</strong>. To control real LEDs, download your schedule and run the Python script locally.
      </p>

      {/* ✅ Pass the function as onAdd prop */}
      <Scheduler onAdd={handleAddEntry} />

      <button
        onClick={downloadSchedule}
        style={{
          marginTop: '10px',
          padding: '8px 16px',
          backgroundColor: '#4CAF50',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Download Schedule (for Arduino)
      </button>

      <ScheduleList schedule={schedule} />
      <LedStripSimulator schedule={schedule} />
    </div>
  );
}

export default App;
import React, { useState } from 'react';

// ✅ Properly receive onAdd as a prop
export default function Scheduler({ onAdd }) {
  const [time, setTime] = useState('12:00');
  const [color, setColor] = useState('#ff0000');

  const handleSubmit = (e) => {
    e.preventDefault();
    // ✅ Now onAdd is guaranteed to be a function (if passed correctly from App)
    onAdd({ time, color });
    // Reset form
    setTime('12:00');
    setColor('#ff0000');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px' }}>
      <h3>Add New Schedule Entry</h3>
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <label>
          Time:
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            step="60"
            style={{ marginLeft: '8px', padding: '4px' }}
          />
        </label>
        <label>
          Color:
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            style={{ marginLeft: '8px', verticalAlign: 'middle' }}
          />
        </label>
        <button
          type="submit"
          style={{
            padding: '6px 12px',
            backgroundColor: '#2196F3',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Add
        </button>
      </div>
    </form>
  );
}

// src/components/ScheduleList.js
import React from 'react';

export default function ScheduleList({ schedule }) {
  if (schedule.length === 0) {
    return <p>No schedule entries yet.</p>;
  }

  return (
    <div style={{ marginTop: '20px' }}>
      <h3>Your Schedule</h3>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {schedule.map((entry, index) => (
          <li
            key={index}
            style={{
              padding: '8px',
              margin: '4px 0',
              backgroundColor: '#f0f0f0',
              borderRadius: '4px',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <span
              style={{
                display: 'inline-block',
                width: '20px',
                height: '20px',
                backgroundColor: entry.color,
                marginRight: '10px',
                border: '1px solid #999'
              }}
            ></span>
            {entry.time}
          </li>
        ))}
      </ul>
    </div>
  );
}
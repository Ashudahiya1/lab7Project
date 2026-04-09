import React from 'react';

export function EmptyState({ onNewSession }) {
  return (
    <div className="empty-state">
      <div className="empty-icon">🏋️</div>
      <div>
        <h1>NO SESSIONS YET</h1>
        <p>START YOUR FIRST REP.</p>
      </div>
      <button className="empty-btn" onClick={onNewSession}>
        + NEW SESSION
      </button>
    </div>
  );
}

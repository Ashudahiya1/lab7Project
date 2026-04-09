import React from 'react';

export function TypingIndicator() {
  return (
    <div className="message-wrapper assistant">
      <div className="message assistant">
        <div className="avatar assistant">🏋️</div>
        <div className="message-content">
          <div className="typing-indicator">
             Bot is grinding...
            <div className="dots">
              <div className="dot"></div>
              <div className="dot"></div>
              <div className="dot"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

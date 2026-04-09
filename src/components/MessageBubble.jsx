import React from 'react';
import { formatTime } from '../utils/formatTime';

export function MessageBubble({ message }) {
  const { role, content, timestamp, isImage } = message;
  const isUser = role === 'user';
  
  const renderContent = () => {
    if (isImage) {
      return <img src={content} alt="Generated UI" className="bubble-image" />;
    }

    if (!isUser && content.includes('```')) {
        // Very basic markdown code block parsing for the assistant
        const parts = content.split(/(```[\s\S]*?```)/g);
        return parts.map((part, index) => {
            if (part.startsWith('```') && part.endsWith('```')) {
                const codeContent = part.slice(3, -3).replace(/^[a-z]+\n/, ''); // remove lang identifier
                return (
                    <pre key={index}>
                        <code>{codeContent}</code>
                    </pre>
                );
            }
            return <span key={index}>{part}</span>;
        });
    }

    return content;
  };

  return (
    <div className={`message-wrapper ${role}`}>
      <div className={`message ${role}`}>
        <div className={`avatar ${role}`}>{isUser ? '🔥' : '🏋️'}</div>
        <div className="message-content">
          <div className="bubble">
            {renderContent()}
          </div>
          <div className="message-timestamp">
            {formatTime(timestamp)}
          </div>
        </div>
      </div>
    </div>
  );
}

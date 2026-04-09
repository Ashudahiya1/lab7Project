import React, { useState, useRef, useEffect } from 'react';

export function InputBar({ onSend, isLoading, mode }) {
  const [input, setInput] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    if (textareaRef.current) {
       textareaRef.current.style.height = '24px';
       textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
    }
  }, [input]);

  const handleSend = () => {
    if (input.trim() && !isLoading) {
      onSend(input.trim());
      setInput('');
      if (textareaRef.current) {
          textareaRef.current.style.height = '24px';
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const placeholder = mode === "chat" ? "TYPE YOUR NEXT REP..." : "DESCRIBE YOUR IMAGE...";

  return (
    <div className="input-area">
      <div className="input-container">
        <textarea
          ref={textareaRef}
          className="input-textarea"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={isLoading}
          rows={1}
        />
        <button 
          className="send-btn" 
          onClick={handleSend}
          disabled={isLoading || !input.trim()}
        >
          SEND IT
        </button>
      </div>
      <div className="disclaimer">
        IRON AI can make mistakes. Always verify with your trainer.
      </div>
    </div>
  );
}

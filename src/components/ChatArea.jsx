import React, { useRef, useEffect, useState } from 'react';
import { MessageBubble } from './MessageBubble';
import { InputBar } from './InputBar';
import { TypingIndicator } from './TypingIndicator';

export function ChatArea({ activeChat, mode, isLoading, onSendMessage, onModeChange, onToggleSidebar, onUpdateTitle }) {
  const messagesEndRef = useRef(null);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editTitle, setEditTitle] = useState("");

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeChat?.messages, isLoading]);

  const handleTitleDoubleClick = () => {
    setEditTitle(activeChat.title);
    setIsEditingTitle(true);
  };

  const handleTitleSave = () => {
    setIsEditingTitle(false);
    if (editTitle.trim() && editTitle !== activeChat.title) {
        onUpdateTitle(activeChat.id, editTitle.trim());
    }
  };

  const handleTitleKeyDown = (e) => {
    if (e.key === 'Enter') handleTitleSave();
    if (e.key === 'Escape') setIsEditingTitle(false);
  };

  if (!activeChat) return null;

  return (
    <div className="chat-area">
      <div className="chat-header">
        <div className="chat-header-title">
          <button className="mobile-menu-btn" onClick={onToggleSidebar}>
            ☰
          </button>
          {isEditingTitle ? (
            <input 
              autoFocus
              className="chat-title-input"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onBlur={handleTitleSave}
              onKeyDown={handleTitleKeyDown}
            />
          ) : (
            <div className="chat-title-display" onDoubleClick={handleTitleDoubleClick}>
              {activeChat.title.toUpperCase()}
            </div>
          )}
        </div>
        
        <div className="mode-toggles">
          <button 
            className={`mode-btn ${mode === 'chat' ? 'active chat' : ''}`}
            onClick={() => onModeChange('chat')}
          >
            💬 CHAT
          </button>
          <button 
            className={`mode-btn ${mode === 'image' ? 'active image' : ''}`}
            onClick={() => onModeChange('image')}
          >
            🖼️ IMAGE
          </button>
        </div>
      </div>
      
      <div className="messages-container">
        {activeChat.messages.map(msg => (
          <MessageBubble key={msg.id} message={msg} />
        ))}
        {isLoading && <TypingIndicator />}
        <div ref={messagesEndRef} />
      </div>
      
      <InputBar onSend={onSendMessage} isLoading={isLoading} mode={mode} />
    </div>
  );
}

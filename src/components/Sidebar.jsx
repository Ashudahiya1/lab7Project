import React from 'react';
import { formatTime, formatGroupLabel } from '../utils/formatTime';

export function Sidebar({ 
  chats, 
  activeChatId, 
  searchQuery, 
  onNewChat, 
  onSelectChat, 
  onDeleteChat, 
  onSearchChange,
  isOpen,
  onToggle 
}) {
  
  // Group chats
  const groupedChats = chats.reduce((acc, chat) => {
    const label = formatGroupLabel(chat.createdAt);
    if (!acc[label]) acc[label] = [];
    acc[label].push(chat);
    return acc;
  }, {});

  return (
    <>
      <div className={`sidebar-overlay ${isOpen ? 'open' : ''}`} onClick={onToggle}></div>
      <div className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          IRON AI 🏋️
        </div>
        
        <button className="new-chat-btn" onClick={onNewChat}>
           + NEW SESSION
        </button>
        
        <div className="search-container">
          <input 
            type="text" 
            className="search-input" 
            placeholder="SEARCH SESSIONS..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
        </div>
        
        <div className="chat-list">
          {Object.entries(groupedChats).map(([label, groupChats]) => (
            <div key={label}>
               <div className="chat-group-label">{label}</div>
               {groupChats.map(chat => (
                 <div 
                   key={chat.id} 
                   className={`chat-item ${chat.id === activeChatId ? 'active' : ''}`}
                   onClick={() => onSelectChat(chat.id)}
                 >
                   <div className="chat-item-content">
                     <div className="chat-title">{chat.title}</div>
                     <div className="chat-timestamp">{formatTime(chat.createdAt)}</div>
                   </div>
                   <button 
                     className="chat-delete-btn"
                     onClick={(e) => {
                       e.stopPropagation();
                       onDeleteChat(chat.id);
                     }}
                     title="Delete Session"
                   >
                     🗑️
                   </button>
                 </div>
               ))}
            </div>
          ))}
        </div>
        
        <div className="sidebar-footer">
           <span>Athlete Profile</span>
           <span style={{cursor: 'pointer'}}>⚙️</span>
        </div>
      </div>
    </>
  );
}

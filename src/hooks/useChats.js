import { useState, useEffect } from 'react';

export function useChats() {
  const [chats, setChats] = useState([]);
  const [activeChatId, setActiveChatId] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem("ironai_chats");
    if (saved) {
      const parsedChats = JSON.parse(saved);
      setChats(parsedChats);
      if (parsedChats.length > 0) {
        setActiveChatId(parsedChats[0].id);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("ironai_chats", JSON.stringify(chats));
  }, [chats]);

  const activeChat = chats.find(c => c.id === activeChatId);

  const createNewChat = () => {
    const newChat = {
      id: Date.now().toString(),
      title: "NEW SESSION",
      messages: [],
      createdAt: new Date().toISOString()
    };
    setChats(prev => [newChat, ...prev]);
    setActiveChatId(newChat.id);
  };

  const deleteChat = (id) => {
    setChats(prev => prev.filter(c => c.id !== id));
    if (activeChatId === id) {
      setActiveChatId(null);
    }
  };

  const updateChat = (updatedChat) => {
    setChats(prev => prev.map(c => c.id === updatedChat.id ? updatedChat : c));
  };

  const searchChats = (query) => {
    if (!query.trim()) return chats;
    const lowerQuery = query.toLowerCase();
    return chats.filter(c => c.title.toLowerCase().includes(lowerQuery));
  };

  return {
    chats,
    activeChatId,
    activeChat,
    createNewChat,
    deleteChat,
    updateChat,
    setActiveChatId,
    searchChats
  };
}

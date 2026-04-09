import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ChatArea } from './components/ChatArea';
import { EmptyState } from './components/EmptyState';
import { useChats } from './hooks/useChats';
import { useHuggingFace } from './hooks/useHuggingFace';

function App() {
  const { 
    chats, 
    activeChatId, 
    activeChat, 
    createNewChat, 
    deleteChat, 
    updateChat, 
    setActiveChatId,
    searchChats
  } = useChats();

  const { isLoading, error, sendMessage, generateImage } = useHuggingFace();

  const [mode, setMode] = useState("chat");
  const [searchQuery, setSearchQuery] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const displayChats = searchChats(searchQuery);

  const handleSendMessage = async (input) => {
    if (!activeChat) return;

    const userMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date().toISOString(),
      isImage: false
    };

    const isFirstMessage = activeChat.messages.length === 0;
    const newTitle = isFirstMessage 
      ? (input.length > 30 ? input.substring(0, 30) + '...' : input) 
      : activeChat.title;

    const updatedChatWithUserMsg = {
      ...activeChat,
      title: newTitle,
      messages: [...activeChat.messages, userMessage]
    };
    
    updateChat(updatedChatWithUserMsg);

    try {
      if (mode === "chat") {
         const reply = await sendMessage(updatedChatWithUserMsg.messages);
         const assistantMessage = {
            id: Date.now().toString(),
            role: 'assistant',
            content: reply,
            timestamp: new Date().toISOString(),
            isImage: false
         };
         updateChat({
            ...updatedChatWithUserMsg,
            messages: [...updatedChatWithUserMsg.messages, assistantMessage]
         });
      } else {
         const imageUrl = await generateImage(input);
         const assistantMessage = {
            id: Date.now().toString(),
            role: 'assistant',
            content: imageUrl,
            timestamp: new Date().toISOString(),
            isImage: true
         };
         updateChat({
            ...updatedChatWithUserMsg,
            messages: [...updatedChatWithUserMsg.messages, assistantMessage]
         });
      }
    } catch (err) {
       const errorMessage = {
            id: Date.now().toString(),
            role: 'assistant',
            content: `ERROR: ${err.message}`,
            timestamp: new Date().toISOString(),
            isImage: false
       };
       updateChat({
          ...updatedChatWithUserMsg,
          messages: [...updatedChatWithUserMsg.messages, errorMessage]
       });
    }
  };

  const handleUpdateTitle = (chatId, newTitle) => {
      const chatToUpdate = chats.find(c => c.id === chatId);
      if (chatToUpdate) {
          updateChat({ ...chatToUpdate, title: newTitle });
      }
  };

  return (
    <div className="app">
      <Sidebar 
        chats={displayChats}
        activeChatId={activeChatId}
        searchQuery={searchQuery}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(false)}
        onNewChat={() => {
          createNewChat();
          if (window.innerWidth <= 768) setSidebarOpen(false);
        }}
        onSelectChat={(id) => {
          setActiveChatId(id);
          if (window.innerWidth <= 768) setSidebarOpen(false);
        }}
        onDeleteChat={deleteChat}
        onSearchChange={setSearchQuery}
      />
      
      <main className="main">
        {activeChat ? (
          <ChatArea 
            activeChat={activeChat}
            mode={mode}
            isLoading={isLoading}
            onSendMessage={handleSendMessage}
            onModeChange={setMode}
            onToggleSidebar={() => setSidebarOpen(true)}
            onUpdateTitle={handleUpdateTitle}
          />
        ) : (
          <EmptyState 
            onNewSession={() => {
              createNewChat();
              setSidebarOpen(false);
            }} 
          />
        )}
      </main>
    </div>
  );
}

export default App;

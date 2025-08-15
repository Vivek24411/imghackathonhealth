import { useState, useEffect } from 'react';
import ChatMessage from './ChatMessage';

const ChatList = () => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadChatData = async () => {
      try {
        const response = await fetch('/chatData.json');
        const data = await response.json();
        setMessages(data);
      } catch (error) {
        console.error('Error loading chat data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadChatData();
  }, []);

  const groupMessagesByDate = (messages) => {
    const grouped = {};
    messages.forEach(message => {
      const date = new Date(message.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      if (!grouped[date]) {
        grouped[date] = [];
      }
      grouped[date].push(message);
    });
    return grouped;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg text-gray-600">Loading chat...</div>
      </div>
    );
  }

  const groupedMessages = groupMessagesByDate(messages);

  return (
    <div className="max-w-4xl mx-auto p-4">
      {Object.entries(groupedMessages).map(([date, dayMessages]) => (
        <div key={date} className="mb-8">
          <div className="text-center mb-4">
            <span className="bg-gray-100 px-3 py-1 rounded-full text-sm text-gray-600">
              {date}
            </span>
          </div>
          {dayMessages.map(message => (
            <ChatMessage
              key={message.id}
              sender={message.sender}
              role={message.role}
              message={message.message}
              isMember={message.sender === 'Rohan'}
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default ChatList;

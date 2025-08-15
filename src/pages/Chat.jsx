import ChatList from '../components/ChatList.jsx';

const Chat = () => {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6 text-gray-900">WhatsApp-style Chat</h2>
      <div className="bg-gray-100 border border-gray-200 rounded-lg">
        <ChatList />
      </div>
    </div>
  );
};

export default Chat;

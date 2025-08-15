const ChatMessage = ({ sender, role, message, isMember }) => {
  const getAvatar = (sender) => {
    const avatarMap = {
      'Rohan': '👤',
      'Ruby': '💎',
      'Dr. Warren': '👨‍⚕️',
      'Carla': '🥗',
      'Rachel': '💪',
      'Advik': '📊',
      'Neel': '🎯'
    };
    return avatarMap[sender] || '👤';
  };

  return (
    <div className={`flex mb-4 ${isMember ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-xs lg:max-w-md ${isMember ? 'flex-row-reverse' : 'flex-row'}`}>
        <div className={`flex-shrink-0 ${isMember ? 'ml-3' : 'mr-3'}`}>
          <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center text-sm">
            {getAvatar(sender)}
          </div>
        </div>
        <div className={`px-4 py-2 rounded-lg ${
          isMember 
            ? 'bg-green-500 text-white rounded-br-none' 
            : 'bg-white border border-gray-200 text-gray-800 rounded-bl-none'
        }`}>
          <div className="text-xs font-medium mb-1 opacity-75">
            {sender} • {role}
          </div>
          <div className="text-sm">{message}</div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;

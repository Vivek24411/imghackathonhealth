const Modal = ({ isOpen, onClose, title, reason, chatSnippet }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-lg w-full mx-4 max-h-96 overflow-y-auto">
        <div className="p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 text-2xl"
            >
              ×
            </button>
          </div>
          <div className="mb-4">
            <h4 className="font-medium text-gray-700 mb-2">Reason:</h4>
            <p className="text-gray-600">{reason}</p>
          </div>
          <div>
            <h4 className="font-medium text-gray-700 mb-2">Related Chat:</h4>
            <div className="bg-gray-50 p-3 rounded-lg">
              <p className="text-sm text-gray-700 italic">"{chatSnippet}"</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Modal;

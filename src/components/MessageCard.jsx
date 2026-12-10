function MessageCard({ message, onDelete }) {
    return (
      <div className="relative bg-[#f9eadb] px-6 py-4 rounded-lg text-[#1a1a1a] font-bold text-base break-words">
        <span>{message}</span>
        <button
          type="button"
          onClick={onDelete}
          aria-label="Delete message"
          className="absolute -top-3 -right-3 w-7 h-7 bg-[#8c2323] hover:bg-[#6e1a1a] text-white rounded-full text-xs font-medium flex items-center justify-center cursor-pointer transition-transform hover:scale-105"
        >
          x
        </button>
      </div>
    );
  }
  
  export default MessageCard;
  
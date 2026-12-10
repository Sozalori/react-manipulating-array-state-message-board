import { useState } from 'react';
import MessageCard from './MessageCard';

function MessageBoard() {
  const [inputValue, setInputValue] = useState('');
  const [messages, setMessages] = useState([
    'Hello all ! This is first message.',
    'Hello all ! This is second message.',
    'Hello all ! This is third message.',
  ]);

  const handleAddMessage = (e) => {
    e.preventDefault();
    if (inputValue.trim() === '') return;

    setMessages([...messages, inputValue.trim()]);
    setInputValue('');
  };

  const handleDeleteMessage = (targetIndex) => {
    setMessages(messages.filter((_, index) => index !== targetIndex));
  };

  return (
    <div className="min-h-screen bg-[#f0fafa] flex flex-col items-center py-12 px-4 font-sans">
      <div className="w-full max-w-[560px] flex flex-col items-center">
        
        {/* หัวข้อ Message board */}
        <h1 className="text-[#4a151b] text-4xl font-extrabold mb-7 tracking-tight">
          Message board
        </h1>

        {/* ฟอร์มรับข้อความและปุ่ม Submit */}
        <form onSubmit={handleAddMessage} className="w-full flex items-center gap-4 mb-9">
          <input
            type="text"
            placeholder="Enter message here"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 bg-white px-5 py-3 text-base text-gray-800 border-2 border-[#8c2323] rounded-2xl outline-none placeholder:text-gray-400"
          />
          <button
            type="submit"
            className="bg-[#8c2323] hover:bg-[#6e1a1a] text-white text-base font-medium px-9 py-3.5 rounded-full cursor-pointer transition-colors"
          >
            Submit
          </button>
        </form>

        {/* รายการกล่องข้อความ */}
        <div className="w-full max-w-[410px] flex flex-col gap-5">
          {messages.map((message, index) => (
            <MessageCard
              key={index}
              message={message}
              onDelete={() => handleDeleteMessage(index)}
            />
          ))}
        </div>

      </div>
    </div>
  );
}

export default MessageBoard;

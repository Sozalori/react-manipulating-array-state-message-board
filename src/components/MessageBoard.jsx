import { useState } from "react";

function MessageBoard() {
  const [messageInput, setMessageInput] = useState("");
  const [messages, setMessages] = useState([]);

  const handleAddMessage = () => {
    if (messageInput.trim() !== "") {
      const newMessage = {
        id: crypto.randomUUID(),
        text: messageInput,
      };
      setMessages([...messages, newMessage]);
    }
    setMessageInput("");
  };

  const handleDeleteMessage = (deleteId) => {
    const newMessages = messages.filter((message) => message.id !== deleteId);
    setMessages(newMessages);
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>
      <div className="message-input-container">
        <label>
          <input
            id="message-text"
            name="message-text"
            type="text"
            placeholder="Enter message here"
            value={messageInput}
            onChange={(event) => setMessageInput(event.target.value)}
          />
        </label>
        <button className="submit-message-button" onClick={handleAddMessage}>
          Submit
        </button>
      </div>
      <div className="board">
        {messages.map((message) => (
          <div className="message" key={message.id}>
            <h1>{message.text}</h1>
            <button
              className="delete-button"
              onClick={() => handleDeleteMessage(message.id)}
            >
              x
          </button>
        </div>
        ))}
      </div>
    </div>
  );
}

export default MessageBoard;
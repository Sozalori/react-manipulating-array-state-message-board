
import { useState } from "react";

function MessageBoard() {
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (inputText.trim() === "") {
      return;
    }

    setMessages((prevMessages) => [...prevMessages, inputText]);
    setInputText("");
  };

  const handleDelete = (indexToDelete) => {
    const newMessages = messages.filter((message, index) => {
      return index !== indexToDelete;
    });

    setMessages(newMessages);
  };

  return (
    <div className="app-wrapper">
      <h1 className="app-title">Message board</h1>

      <form onSubmit={handleSubmit} className="message-input-container">
        <input
          id="message-text"
          name="message-text"
          type="text"
          placeholder="Enter message here"
          value={inputText}
          onChange={(event) => setInputText(event.target.value)}
          className="message-text-input"
        />

        <button type="submit">
          Submit
        </button>
      </form>

      <div className="board">
        {messages.map((message, index) => (
          <div key={index} className="message">
            <p>{message}</p>

            <button
              type="button"
              onClick={() => handleDelete(index)}
              className="delete-button"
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

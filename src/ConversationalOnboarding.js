import React, { useState } from 'react';
import './App.css';

function ConversationalOnboarding() {
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Welcome! What is your main goal for global expansion?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { sender: 'user', text: input }]);
    // Simple bot response logic
    let botReply = '';
    if (messages.length === 1) botReply = 'Which markets are you interested in?';
    else if (messages.length === 3) botReply = 'What talent or team profiles do you need?';
    else botReply = 'Thank you! We will guide you further.';
    setTimeout(() => {
      setMessages(msgs => [...msgs, { sender: 'bot', text: botReply }]);
    }, 500);
    setInput('');
  };

  return (
    <div className="conversational-onboarding">
      <div className="chat-window">
        {messages.map((msg, idx) => (
          <div key={idx} className={msg.sender === 'bot' ? 'bot-msg' : 'user-msg'}>
            {msg.text}
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type your response..."
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </div>
  );
}

export default ConversationalOnboarding;

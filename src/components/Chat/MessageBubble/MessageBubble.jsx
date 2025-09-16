// src/components/Chat/MessageBubble/MessageBubble.jsx
import React from 'react';
import { formatTimestamp } from '../../../utils/helpers';
import { useTypingEffect } from '../../../hooks/useTypingEffect';
import './MessageBubble.scss';

const MessageBubble = ({ message }) => {
  const { displayedText, isTyping } = useTypingEffect(
    message.isBot ? message.content : null,
    50
  );
  console.log('message: ',message)

  const content = message.isBot ? displayedText : message.content;
  const showCursor = message.isBot && isTyping;

  return (
    <div className={`message-bubble ${message.isBot ? 'bot' : 'user'} ${message.isError ? 'error' : ''}`}>
      <div className="message-content">
        <div className="message-text">
          {content}
          
        </div>
        
        <div className="message-timestamp">
          {formatTimestamp(message.timestamp)}
        </div>
      </div>
      
      {message.isBot && (
        <div className="message-avatar">
          🤖
        </div>
      )}
      
      {!message.isBot && (
        <div className="message-avatar user-avatar">
          👤
        </div>
      )}
    </div>
  );
};

export default MessageBubble;
// src/components/Chat/MessageList/MessageList.jsx
import React from 'react';
import MessageBubble from '../MessageBubble/MessageBubble';
import TypingIndicator from '../TypingIndicator/TypingIndicator';
import './MessageList.scss';

const MessageList = ({ messages, loading, messagesEndRef }) => {
    if (messages.length === 0 && !loading) {
        return (
            <div className="message-list empty">
                <div className="welcome-message">
                    <h3>Welcome to RAG News Chatbot!</h3>
                    <p>I can help you find information about recent news. Try asking me about:</p>
                    <ul>
                        <li>Latest technology news</li>
                        <li>Current world events</li>
                        <li>Business and market updates</li>
                        <li>Sports and entertainment</li>
                    </ul>
                    <p>Start by typing your question below!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="message-list">
            <div className="messages-container">
                {messages.map((message) => (
                    <MessageBubble
                        key={message.id}
                        message={message}
                    />
                ))}

                {loading && <TypingIndicator />}

                <div ref={messagesEndRef} />
            </div>
        </div>
    );
};

export default MessageList;
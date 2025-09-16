// src/components/Chat/ChatContainer/ChatContainer.jsx
import React from 'react';
import { useChat } from '../../../hooks/useChat';
import MessageList from '../MessageList/MessageList';
import MessageInput from '../MessageInput/MessageInput';
import SessionControls from '../../Session/SessionControls/SessionControls';
import ErrorBoundary from '../../common/ErrorBoundary/ErrorBoundary';
import './ChatContainer.scss';

const ChatContainer = () => {
    const {
        messages,
        loading,
        error,
        sessionId,
        messagesEndRef,
        sendMessage,
        clearChat,
        clearError
    } = useChat();

    return (
        <ErrorBoundary>
            <div className="chat-container">
                <header className="chat-header">
                    <h1>RAG News Chatbot</h1>
                    <p>Ask me anything about recent news!</p>
                    <SessionControls onClearChat={clearChat} sessionId={sessionId} />
                </header>

                <main className="chat-main">
                    {error && (
                        <div className="error-banner">
                            <span>{error}</span>
                            <button onClick={clearError} className="error-close">×</button>
                        </div>
                    )}

                    <MessageList
                        messages={messages}
                        loading={loading}
                        messagesEndRef={messagesEndRef}
                    />
                </main>

                <footer className="chat-footer">
                    <MessageInput
                        onSendMessage={sendMessage}
                        disabled={loading}
                    />
                </footer>
            </div>
        </ErrorBoundary>
    );
};

export default ChatContainer;
// src/components/Chat/MessageInput/MessageInput.jsx
import React, { useState, useRef, useEffect } from 'react';
import { validateMessage } from '../../../utils/helpers';
import './MessageInput.scss';

const MessageInput = ({ onSendMessage, disabled }) => {
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const textareaRef = useRef(null);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [message]);

    const handleSubmit = (e) => {
        e.preventDefault();

        const validation = validateMessage(message);
        if (!validation.isValid) {
            setError(validation.error);
            return;
        }

        onSendMessage(message.trim());
        setMessage('');
        setError('');
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit(e);
        }
    };

    return (
        <form className="message-input" onSubmit={handleSubmit}>
            <div className="input-container">
                <textarea
                    ref={textareaRef}
                    value={message}
                    onChange={(e) => {
                        setMessage(e.target.value);
                        setError('');
                    }}
                    onKeyPress={handleKeyPress}
                    placeholder="Ask me about recent news..."
                    disabled={disabled}
                    rows={1}
                    maxLength={1000}
                />

                <button
                    type="submit"
                    className="send-button"
                    disabled={disabled || !message.trim()}
                    title="Send message (Enter)"
                >
                    {disabled ? '⏳' : '📤'}
                </button>
            </div>

            {error && <div className="input-error">{error}</div>}

            <div className="input-hint">
                Press Enter to send, Shift+Enter for new line
            </div>
        </form>
    );
};

export default MessageInput;
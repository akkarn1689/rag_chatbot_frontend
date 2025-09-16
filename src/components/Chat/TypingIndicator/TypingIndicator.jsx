// src/components/Chat/TypingIndicator/TypingIndicator.jsx
import React from 'react';
import './TypingIndicator.scss';

const TypingIndicator = () => {
    return (
        <div className="typing-indicator">
            <div className="message-bubble bot typing">
                <div className="message-content">
                    <div className="typing-dots">
                        <div className="dot"></div>
                        <div className="dot"></div>
                        <div className="dot"></div>
                    </div>
                </div>
                <div className="message-avatar">
                    🤖
                </div>
            </div>
        </div>
    );
};

export default TypingIndicator;
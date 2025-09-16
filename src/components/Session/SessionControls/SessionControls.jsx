// src/components/Session/SessionControls/SessionControls.jsx
import React, { useState } from 'react';
import { truncateText } from '../../../utils/helpers';
import './SessionControls.scss';

const SessionControls = ({ onClearChat, sessionId }) => {
    const [showConfirm, setShowConfirm] = useState(false);
    const [isClearing, setIsClearing] = useState(false);

    const handleClearChat = async () => {
        if (!showConfirm) {
            setShowConfirm(true);
            return;
        }

        try {
            setIsClearing(true);
            await onClearChat();
            setShowConfirm(false);
        } catch (error) {
            console.error('Failed to clear chat:', error);
        } finally {
            setIsClearing(false);
        }
    };

    const handleCancel = () => {
        setShowConfirm(false);
    };

    return (
        <div className="session-controls">
            <div className="session-info">
                {/* <span className="session-id">
                    Session: {truncateText(sessionId, 8)}
                </span> */}
            </div>

            <div className="session-actions">
                {!showConfirm ? (
                    <button
                        className="clear-button"
                        onClick={handleClearChat}
                        disabled={isClearing}
                        title="Clear chat history"
                    >
                        🗑️ Clear Chat
                    </button>
                ) : (
                    <div className="confirm-actions">
                        <span className="confirm-text">Clear all messages?</span>
                        <button
                            className="confirm-yes"
                            onClick={handleClearChat}
                            disabled={isClearing}
                        >
                            {isClearing ? '⏳' : '✓'}
                        </button>
                        <button
                            className="confirm-no"
                            onClick={handleCancel}
                            disabled={isClearing}
                        >
                            ✗
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SessionControls;
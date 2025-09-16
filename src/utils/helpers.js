// src/utils/helpers.js
import { UI_CONFIG } from './constants';

export const formatTimestamp = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
    });
};

export const formatRelativeTime = (timestamp) => {
    const now = new Date();
    const date = new Date(timestamp);
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) return 'Just now';
    if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`;
    if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`;
    return date.toLocaleDateString();
};

export const validateMessage = (message) => {
    if (!message || typeof message !== 'string') {
        return { isValid: false, error: 'Message is required' };
    }

    if (message.trim().length === 0) {
        return { isValid: false, error: 'Message cannot be empty' };
    }

    if (message.length > UI_CONFIG.MAX_MESSAGE_LENGTH) {
        return {
            isValid: false,
            error: `Message too long (max ${UI_CONFIG.MAX_MESSAGE_LENGTH} characters)`
        };
    }

    return { isValid: true };
};

export const truncateText = (text, maxLength = 100) => {
    if (!text || text.length <= maxLength) return text;
    return text.substring(0, maxLength - 3) + '...';
};
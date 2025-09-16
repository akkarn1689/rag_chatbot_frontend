// src/utils/constants.js
export const API_CONFIG = {
    BASE_URL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api',
    TIMEOUT: 30000
};

export const UI_CONFIG = {
    TYPING_SPEED: parseInt(process.env.REACT_APP_TYPING_SPEED) || 50,
    SESSION_TIMEOUT: parseInt(process.env.REACT_APP_SESSION_TIMEOUT) || 3600000,
    MAX_MESSAGE_LENGTH: 1000,
    SCROLL_DELAY: 100
};

export const MESSAGE_TYPES = {
    USER: 'user',
    BOT: 'bot',
    ERROR: 'error',
    SYSTEM: 'system'
};
// src/services/chatService.js
import api from './api';

class ChatService {
    async sendMessage(message, sessionId) {
        try {
            const response = await api.post('/chat/message', {
                message,
                sessionId
            });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || error.message || 'Failed to send message');
        }
    }

    async getChatHistory(sessionId) {
        try {
            const response = await api.get(`/chat/history/${sessionId}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Failed to get chat history');
        }
    }

    async clearSession(sessionId) {
        try {
            const response = await api.delete(`/chat/session/${sessionId}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Failed to clear session');
        }
    }
}

export default new ChatService();
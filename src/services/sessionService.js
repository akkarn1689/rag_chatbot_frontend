// src/services/sessionService.js
import api from './api';
import { v4 as uuidv4 } from 'uuid';

class SessionService {
    getSessionId() {
        let sessionId = sessionStorage.getItem('sessionId');
        if (!sessionId) {
            sessionId = uuidv4();
            sessionStorage.setItem('sessionId', sessionId);
        }
        return sessionId;
    }

    async getCurrentSession() {
        try {
            const response = await api.get('/session/current');
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Failed to get session info');
        }
    }

    async resetSession() {
        try {
            const response = await api.post('/session/reset');
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.error || 'Failed to reset session');
        }
    }

    clearLocalSession() {
        sessionStorage.removeItem('sessionId');
    }

    generateNewSession() {
        const sessionId = uuidv4();
        sessionStorage.setItem('sessionId', sessionId);
        return sessionId;
    }
}

export default new SessionService();
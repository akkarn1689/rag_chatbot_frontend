// src/hooks/useSession.js
import { useState, useEffect } from 'react';
import sessionService from '../services/sessionService';

export const useSession = () => {
    const [sessionInfo, setSessionInfo] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        loadSessionInfo();
    }, []);

    const loadSessionInfo = async () => {
        try {
            setLoading(true);
            const info = await sessionService.getCurrentSession();
            setSessionInfo(info);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const resetSession = async () => {
        try {
            setLoading(true);
            await sessionService.resetSession();
            sessionService.clearLocalSession();
            const newSessionId = sessionService.generateNewSession();
            await loadSessionInfo();
            return newSessionId;
        } catch (err) {
            setError(err.message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    return {
        sessionInfo,
        loading,
        error,
        resetSession,
        refreshSession: loadSessionInfo
    };
};
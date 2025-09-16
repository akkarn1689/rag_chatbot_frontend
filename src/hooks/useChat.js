// src/hooks/useChat.js
import { useState, useCallback, useRef, useEffect } from 'react';
import chatService from '../services/chatService';
import sessionService from '../services/sessionService';

export const useChat = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [sessionId, setSessionId] = useState(null);
    const messagesEndRef = useRef(null);

    // Initialize session
    useEffect(() => {
        const initSession = () => {
            const currentSessionId = sessionService.getSessionId();
            setSessionId(currentSessionId);

            // Load chat history
            loadChatHistory(currentSessionId);
        };

        initSession();
    }, []);

    // Auto scroll to bottom
    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const loadChatHistory = useCallback(async (sessionId) => {
        try {
            setLoading(true);
            const historyData = await chatService.getChatHistory(sessionId);
            setMessages(historyData.messages || []);
        } catch (err) {
            console.warn('Could not load chat history:', err.message);
            // Don't show error for history loading failure
        } finally {
            setLoading(false);
        }
    }, []);

    const sendMessage = useCallback(async (messageText) => {
        if (!messageText.trim() || loading) return;

        const userMessage = {
            id: Date.now().toString(),
            content: messageText,
            isBot: false,
            timestamp: new Date().toISOString()
        };

        // Add user message immediately
        setMessages(prev => [...prev, userMessage]);
        setLoading(true);
        setError(null);

        try {
            const response = await chatService.sendMessage(messageText, sessionId);

            const botMessage = {
                id: (Date.now() + 1).toString(),
                content: response.message,
                isBot: true,
                timestamp: response.timestamp
            };

            setMessages(prev => [...prev, botMessage]);
        } catch (err) {
            setError(err.message);

            // Add error message to chat
            const errorMessage = {
                id: (Date.now() + 1).toString(),
                content: 'SSorry, encountered an error processing your message. Please try again.',
                isBot: true,
                timestamp: new Date().toISOString(),
                isError: true
            };

            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    }, [sessionId, loading]);

    const clearChat = useCallback(async () => {
        try {
            setLoading(true);
            await chatService.clearSession(sessionId);

            // Generate new session
            const newSessionId = sessionService.generateNewSession();
            setSessionId(newSessionId);
            setMessages([]);
            setError(null);
        } catch (err) {
            setError('Failed to clear chat. Please refresh the page.');
        } finally {
            setLoading(false);
        }
    }, [sessionId]);

    return {
        messages,
        loading,
        error,
        sessionId,
        messagesEndRef,
        sendMessage,
        clearChat,
        clearError: () => setError(null)
    };
};
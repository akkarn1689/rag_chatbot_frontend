/ src/utils / formatters.js
export const formatMessageContent = (content) => {
    if (!content) return '';

    // Basic markdown-like formatting
    return content
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/`(.*?)`/g, '<code>$1</code>')
        .replace(/\n/g, '<br/>');
};

export const formatSessionInfo = (sessionInfo) => {
    if (!sessionInfo) return null;

    return {
        ...sessionInfo,
        createdAt: formatRelativeTime(sessionInfo.createdAt),
        lastActivity: formatRelativeTime(sessionInfo.lastActivity)
    };
};
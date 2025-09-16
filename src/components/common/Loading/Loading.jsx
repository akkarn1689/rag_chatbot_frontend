// src/components/common/Loading/Loading.jsx
import React from 'react';
import './Loading.scss';

const Loading = ({ message = 'Loading...' }) => {
    return (
        <div className="loading">
            <div className="loading-spinner">
                <div className="spinner"></div>
            </div>
            <div className="loading-message">{message}</div>
        </div>
    );
};

export default Loading;
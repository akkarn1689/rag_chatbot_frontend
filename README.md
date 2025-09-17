# RAG-Powered News Chatbot - Frontend

A modern React frontend for a news chatbot that uses Retrieval-Augmented Generation (RAG) to provide intelligent responses about recent news articles from The Guardian.

## 🚀 Live Demo

- **Frontend App**: https://rag-chatbot-news.netlify.app/

## ✨ Features

- **Modern Chat Interface**: Clean, responsive design with smooth animations
- **Real-time Typing Effect**: Animated bot responses for better user experience
- **Session Management**: Persistent chat sessions across browser refreshes
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Error Handling**: Comprehensive error boundaries and user feedback
- **News-focused**: Specialized interface for news queries and responses

## 🛠 Tech Stack

- **Framework**: React 19.1.1
- **Styling**: SCSS with custom design system
- **HTTP Client**: Axios 1.12.2
- **State Management**: React Hooks (useState, useEffect)
- **Build Tool**: Create React App 5.0.1
- **Session Management**: UUID 13.0.0
- **Deployment**: Netlify

## 📁 Project Structure

```
src/
├── components/
│   ├── Chat/
│   │   ├── ChatContainer/     # Main chat interface
│   │   ├── MessageList/       # Message display component
│   │   ├── MessageBubble/     # Individual message component
│   │   ├── MessageInput/      # User input component
│   │   └── TypingIndicator/   # Loading animation
│   ├── Session/
│   │   └── SessionControls/   # Session management UI
│   └── common/
│       ├── ErrorBoundary/     # Error handling
│       └── Loading/           # Loading states
├── hooks/
│   ├── useChat.js            # Chat state management
│   ├── useSession.js         # Session management
│   └── useTypingEffect.js    # Typing animation logic
├── services/
│   ├── api.js                # Axios configuration
│   ├── chatService.js        # Chat API calls
│   └── sessionService.js     # Session management
├── styles/
│   ├── globals.scss          # Global styles
│   ├── variables.scss        # SCSS variables
│   ├── mixins.scss           # SCSS mixins
│   └── reset.scss            # CSS reset
├── utils/
│   ├── constants.js          # App constants
│   ├── helpers.js            # Utility functions
│   └── formatters.js         # Data formatters
├── App.jsx                   # Root component
└── index.js                  # App entry point
```

## 🔧 Installation & Setup

### Prerequisites

- Node.js 18+
- npm

### Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/akkarn1689/rag-chatbot-frontend.git
   cd rag-chatbot-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   ```bash
   cp .env.example .env
   ```
   
   Update `.env` with your backend URL:
   ```env
   REACT_APP_API_BASE_URL=http://localhost:5000/api
   REACT_APP_TYPING_SPEED=50
   REACT_APP_SESSION_TIMEOUT=3600000
   ```

4. **Start development server**
   ```bash
   npm start
   ```

5. **Open in browser**
   ```
   http://localhost:3000
   ```

## 🔄 State Management

### Chat State Flow
```
User Input → useChat Hook → API Call → Response → UI Update
```

### Session Management
```
Page Load → Check SessionStorage → Create/Restore Session → Sync with Backend
```

### Error Handling
```
API Error → Error Boundary → User Notification → Graceful Fallback
```

## 🎭 Animations & Interactions

### Typing Effect
- Character-by-character animation for bot responses
- Configurable speed (default: 50ms per character)
- Cursor blinking animation
- Smooth transitions

### Loading States
- Typing indicator with animated dots
- Button loading states
- Progressive content loading

### Micro-interactions
- Hover effects on interactive elements
- Smooth transitions between states
- Visual feedback for user actions

### Error Handling
- Network error recovery
- Rate limiting detection
- Graceful degradation
- User-friendly error messages

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `REACT_APP_API_BASE_URL` | Backend API URL | http://localhost:5000/api |
| `REACT_APP_TYPING_SPEED` | Typing animation speed (ms) | 50 |
| `REACT_APP_SESSION_TIMEOUT` | Session timeout (ms) | 3600000 |

## 🛠 Development

### Code Style
- ESLint configuration for React
- Prettier for code formatting
- Husky for pre-commit hooks
- Conventional commits

### File Naming
- Components: PascalCase (e.g., `MessageBubble.jsx`)
- Hooks: camelCase with 'use' prefix (e.g., `useChat.js`)
- Utilities: camelCase (e.g., `formatters.js`)
- Styles: match component name (e.g., `MessageBubble.scss`)

### SCSS Organization
- Variables and mixins in `styles/` directory
- Component styles co-located with components
- Global styles for app-wide rules
- BEM methodology for CSS classes

## 🔍 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Follow code style guidelines
4. Write tests for new features
5. Update documentation
6. Submit a pull request

## 📞 Support

- Create an issue for bugs or feature requests
- Check browser console for client-side errors
- Verify API connectivity with backend health endpoint
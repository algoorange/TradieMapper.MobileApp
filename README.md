# Tradie Mobile App

A local service marketplace mobile application built with React Native, similar to Airtasker. Connect service providers (taskers) with people who need tasks done (posters).

## Features

- **User Authentication**: Login, Register, Forgot Password
- **Task Management**: Create, edit, browse, and manage tasks
- **Bidding System**: Taskers can bid on tasks with custom offers
- **Real-time Chat**: WebSocket-based messaging between posters and taskers
- **Location Services**: GPS-based task searching and filtering
- **User Profiles**: View ratings, reviews, and past work

## Tech Stack

- **Frontend**: React Native (Expo)
- **State Management**: Redux Toolkit
- **Navigation**: React Navigation v6
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **API Client**: Axios
- **Real-time**: Socket.IO
- **Maps**: react-native-maps (Google Maps)
- **Storage**: AsyncStorage
- **Backend**: FastAPI (separate repository)
- **Database**: MongoDB

## Project Structure

```
TradieMobileApp/
├── src/
│   ├── components/       # Reusable UI components
│   │   └── common/       # Common components (Button, Input, Card)
│   ├── screens/          # Screen components
│   │   ├── auth/         # Authentication screens
│   │   ├── main/         # Main tab screens
│   │   ├── task/         # Task-related screens
│   │   ├── chat/         # Chat screens
│   │   ├── bid/          # Bidding screens
│   │   └── profile/      # Profile screens
│   ├── navigation/       # Navigation configuration
│   ├── store/            # Redux store and slices
│   │   └── slices/       # Redux slices (auth, tasks, bids, chat)
│   ├── services/         # API and external services
│   │   └── api/          # API service layer
│   ├── hooks/            # Custom React hooks
│   ├── utils/            # Utility functions
│   ├── types/            # TypeScript type definitions
│   └── config/           # App configuration and constants
├── assets/               # Images, fonts, and other assets
├── App.tsx               # Root component
├── app.json              # Expo configuration
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript configuration
├── tailwind.config.js    # Tailwind CSS configuration
└── babel.config.js       # Babel configuration
```

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- iOS Simulator (Mac) or Android Studio (for Android development)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd TradieMobileApp2
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env.example` to `.env`
   - Update the API endpoints and Google Maps API key

4. Start the development server:
```bash
npm start
```

5. Run on a device:
   - iOS: Press `i` or run `npm run ios`
   - Android: Press `a` or run `npm run android`
   - Web: Press `w` or run `npm run web`

## Configuration

### API Configuration

Update `src/config/constants.ts` with your backend API URL:

```typescript
export const API_BASE_URL = 'http://your-api-url.com';
export const SOCKET_URL = 'ws://your-api-url.com';
```

### Google Maps API Key

Add your Google Maps API key in `app.json`:

```json
{
  "expo": {
    "android": {
      "config": {
        "googleMaps": {
          "apiKey": "YOUR_ANDROID_GOOGLE_MAPS_API_KEY"
        }
      }
    },
    "ios": {
      "config": {
        "googleMapsApiKey": "YOUR_IOS_GOOGLE_MAPS_API_KEY"
      }
    }
  }
}
```

## Architecture

### SOLID Principles

The application follows SOLID principles:

- **Single Responsibility**: Each module has a single, well-defined purpose
- **Open/Closed**: Components are open for extension but closed for modification
- **Liskov Substitution**: Derived types can replace base types
- **Interface Segregation**: Specific interfaces rather than general-purpose ones
- **Dependency Inversion**: Depend on abstractions, not concretions

### State Management

Redux Toolkit is used for global state management with the following slices:

- **auth**: User authentication and profile
- **tasks**: Task listing, creation, and management
- **bids**: Bidding functionality
- **chat**: Real-time messaging

### API Layer

The API layer is abstracted into service classes:

- `authService`: Authentication endpoints
- `taskService`: Task CRUD operations
- `bidService`: Bidding operations
- `chatService`: Chat and messaging

### Navigation

React Navigation v6 provides:

- **Auth Stack**: Login, Register, Forgot Password
- **Main Tabs**: Home, Browse, My Tasks, Messages, Profile
- **Modal Screens**: Task Details, Create/Edit Task, Chat, Bids

## Key Features Implementation

### Authentication Flow

- JWT tokens stored in AsyncStorage
- Automatic token refresh on 401 responses
- Protected routes based on authentication state

### Real-time Chat

- Socket.IO connection for instant messaging
- Typing indicators
- Read receipts
- Message history

### Location Services

- GPS-based task discovery
- Distance calculation
- Location-based filtering
- Map integration

## Development Guidelines

### Code Style

- Use TypeScript for type safety
- Follow React Native best practices
- Use functional components and hooks
- Keep components small and focused

### Testing

```bash
npm test
```

### Building for Production

#### Android

```bash
expo build:android
```

#### iOS

```bash
expo build:ios
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License

## Support

For issues and questions, please open an issue on GitHub.


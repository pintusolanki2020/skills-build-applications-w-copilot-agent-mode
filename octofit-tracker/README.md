# OctoFit Tracker - Multi-Tier Fitness Application

A modern fitness tracking application built with React 19 (Vite), Node.js/Express, and MongoDB.

## Architecture

```
octofit-tracker/
├── frontend/          # React 19 + Vite frontend
├── backend/           # Node.js + Express + TypeScript API
└── README.md          # This file
```

## Prerequisites

- Node.js 18+ (for both frontend and backend)
- npm or yarn
- MongoDB 5.0+ (local or Atlas)
- Git

## Port Configuration

- **Frontend**: http://localhost:5173 (Vite dev server)
- **Backend API**: http://localhost:8000
- **MongoDB**: mongodb://localhost:27017 (local) or configured via MONGODB_URI

## Quick Start

### 1. Frontend Setup

```bash
cd octofit-tracker/frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The frontend will be available at http://localhost:5173

### 2. Backend Setup

```bash
cd octofit-tracker/backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Update MONGODB_URI in .env if needed

# Start development server
npm run dev

# Build TypeScript
npm run build

# Run production build
npm start
```

The backend API will be available at http://localhost:8000

### 3. MongoDB Setup

#### Local MongoDB
```bash
# Install MongoDB Community Edition
# https://docs.mongodb.com/manual/installation/

# Start MongoDB service
mongod --dbpath /path/to/data
```

#### MongoDB Atlas (Cloud)
```bash
# Create a cluster at https://cloud.mongodb.com
# Update MONGODB_URI in backend/.env with your connection string
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/octofit-tracker
```

## API Endpoints

### Health Check
- `GET /health` - Server health status

### Users (Coming Soon)
- `GET /api/users` - List all users
- `POST /api/users` - Create a new user
- `GET /api/users/:id` - Get user details
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

### Workouts (Coming Soon)
- `GET /api/workouts` - List workouts
- `POST /api/workouts` - Log a workout
- `GET /api/workouts/:id` - Get workout details
- `PUT /api/workouts/:id` - Update workout
- `DELETE /api/workouts/:id` - Delete workout

## Technology Stack

### Frontend
- **React 19** - UI library
- **Vite** - Build tool and dev server
- **TypeScript** - Type safety
- **CSS/SCSS** - Styling (to be added)

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **Mongoose** - MongoDB object modeling
- **CORS** - Cross-origin resource sharing

### Database
- **MongoDB** - NoSQL database
- **Mongoose** - ODM (Object Document Mapper)

## Environment Variables

### Backend (.env)
```
PORT=8000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/octofit-tracker
CORS_ORIGIN=http://localhost:5173
```

## Development

### Running Both Services

Open two terminal windows:

**Terminal 1 - Frontend**
```bash
cd octofit-tracker/frontend
npm run dev
```

**Terminal 2 - Backend**
```bash
cd octofit-tracker/backend
npm run dev
```

**Terminal 3 - MongoDB** (if running locally)
```bash
mongod
```

## TypeScript

Both frontend and backend are configured with TypeScript strict mode for maximum type safety.

### Frontend
- `tsconfig.json` - Main TypeScript configuration
- `tsconfig.node.json` - Vite configuration

### Backend
- `tsconfig.json` - TypeScript configuration with declaration files

## Building for Production

### Frontend
```bash
cd octofit-tracker/frontend
npm run build
# Output: dist/
```

### Backend
```bash
cd octofit-tracker/backend
npm run build
# Output: dist/
npm start  # Run compiled JavaScript
```

## Project Structure

```
octofit-tracker/
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   └── .gitignore
├── backend/
│   ├── src/
│   │   ├── index.ts
│   │   └── models/
│   │       ├── User.ts
│   │       └── Workout.ts
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   └── .gitignore
└── README.md
```

## Next Steps

1. ✅ Initialize project structure
2. ⬜ Implement user authentication
3. ⬜ Create API routes for users and workouts
4. ⬜ Build frontend components and pages
5. ⬜ Add form validation
6. ⬜ Implement data visualization
7. ⬜ Add testing (Jest, Vitest)
8. ⬜ Deploy to production

## License

MIT

## Support

For issues and questions, please refer to the project's GitHub issues.

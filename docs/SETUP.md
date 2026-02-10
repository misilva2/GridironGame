# Development Setup Guide

## Quick Start (5 minutes)

### Prerequisites
- Node.js >= 18.0.0
- npm >= 9.0.0
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/misilva2/GridironGame.git
cd GridironGame

# Install all dependencies (root + workspaces)
npm run install:all

# Copy environment variables
cp .env.example .env

# Start development servers (client + API)
npm run dev
```

**Access the application:**
- Client: http://localhost:3000
- API: http://localhost:3001

---

## Full Development Environment

### With Docker (Recommended)

Includes PostgreSQL, MongoDB, and Redis:

```bash
# Start databases
docker-compose up -d

# Verify all services are healthy
docker-compose ps

# Install dependencies
npm run install:all

# Start dev servers
npm run dev
```

**Database URLs** (already configured in .env.example):
- PostgreSQL: `localhost:5432`
- MongoDB: `localhost:27017`
- Redis: `localhost:6379`

### Without Docker

Install databases manually:

**macOS (Homebrew):**
```bash
brew install postgresql@14 mongodb-community redis
brew services start postgresql@14
brew services start mongodb-community
brew services start redis
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib mongodb redis-server
sudo systemctl start postgresql mongodb redis
```

**Windows:**
Download installers from official websites or use chocolatey:
```powershell
choco install postgresql mongodb redis-64
```

---

## Project Structure Tour

```
GridironGame/
├── client/              # React frontend
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── screens/     # Main game screens
│   │   ├── store/       # Redux state management
│   │   ├── data/        # JSON game data (positions, events)
│   │   └── assets/      # Images, sounds (to be added)
│   └── package.json
│
├── server/              # Node.js API
│   ├── src/
│   │   ├── routes/      # API endpoints
│   │   ├── middleware/  # Auth, error handling
│   │   ├── models/      # Database schemas (TBD)
│   │   ├── services/    # Business logic (TBD)
│   │   └── config/      # Database configuration
│   └── package.json
│
├── shared/              # TypeScript types used by both
│   ├── src/
│   │   ├── types/       # Game type definitions
│   │   ├── enums.ts     # Shared enumerations
│   │   └── constants.ts # Game constants
│   └── package.json
│
├── docs/                # Documentation
│   ├── GAME_DESIGN.md   # Complete game systems
│   ├── EVENTS_GUIDE.md  # How to create events
│   └── API_DOCS.md      # API reference
│
└── package.json         # Root workspace config
```

---

## Development Workflow

### Starting Work

```bash
# Always pull latest changes
git pull origin main

# Create a feature branch
git checkout -b feature/your-feature-name

# Install any new dependencies
npm run install:all

# Start dev environment
npm run dev
```

### Making Changes

**Client changes:**
- Edit files in `client/src/`
- Hot reload updates automatically
- Check browser console for errors

**Server changes:**
- Edit files in `server/src/`
- Nodemon restarts server automatically
- Check terminal for errors

**Shared types:**
- Edit files in `shared/src/`
- Run `npm run build:shared` to rebuild
- Both client and server import these types

### Testing Your Changes

```bash
# Run all tests
npm test

# Run tests in watch mode (as you code)
npm run test:watch

# Run tests with coverage
npm run test:coverage

# Lint your code
npm run lint

# Auto-fix linting issues
npm run lint:fix
```

### Committing Changes

```bash
# Stage your changes
git add .

# Commit with conventional commit message
git commit -m "feat: add new training event system"

# Push to your branch
git push origin feature/your-feature-name
```

**Commit message formats:**
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation only
- `style:` Code style (formatting, no logic change)
- `refactor:` Code restructuring
- `test:` Adding tests
- `chore:` Maintenance tasks

---

## Common Tasks

### Adding a New Screen

1. Create component in `client/src/screens/YourScreen.tsx`
2. Add route in `client/src/App.tsx`
3. Link from navigation or another screen

### Creating a New Event

1. Create JSON file in `client/src/data/events/`
2. Follow the structure in `docs/EVENTS_GUIDE.md`
3. Test triggers and outcomes in-game

### Adding a New API Endpoint

1. Create route handler in `server/src/routes/`
2. Add to `server/src/index.ts` imports
3. Document in `docs/API_DOCS.md`
4. Add middleware if needed (auth, validation)

### Updating Shared Types

1. Edit type in `shared/src/types/`
2. Rebuild: `cd shared && npm run build`
3. TypeScript will show errors in client/server if breaking change

---

## Debugging

### Frontend Issues

**Chrome DevTools:**
```
F12 → Console tab for errors
     → Redux DevTools for state inspection
     → Network tab for API calls
```

**React DevTools:**
Install the Chrome extension for component inspection

### Backend Issues

**Server logs:**
Check the terminal where you ran `npm run dev:server`

**Database inspection:**
```bash
# PostgreSQL
psql -U gridiron_admin -d gridiron_legacy

# MongoDB
mongosh gridiron_legacy
```

**API Testing:**
Use Postman, Insomnia, or curl:
```bash
curl http://localhost:3001/health
```

---

## Environment Variables

Key variables in `.env`:

```bash
# Server
NODE_ENV=development
PORT=3001

# Databases
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=gridiron_legacy
POSTGRES_USER=gridiron_admin
POSTGRES_PASSWORD=your_password

MONGODB_URI=mongodb://localhost:27017/gridiron_legacy

# Auth
JWT_SECRET=your-secret-key-change-in-production

# Client
REACT_APP_API_URL=http://localhost:3001
```

---

## Helpful Commands Reference

```bash
# Development
npm run dev                    # Start both client & server
npm run dev:client             # Client only
npm run dev:server             # Server only

# Building
npm run build                  # Build all packages
npm run build:client           # Build client for production
npm run build:server           # Build server for production

# Testing
npm test                       # Run all tests
npm run test:client            # Client tests only
npm run test:server            # Server tests only
npm run test:coverage          # With coverage report

# Code Quality
npm run lint                   # Check for issues
npm run lint:fix               # Auto-fix issues
npm run format                 # Format with Prettier

# Database
npm run db:migrate             # Run migrations
npm run db:seed                # Seed test data

# Cleanup
npm run clean                  # Remove all node_modules and dist
```

---

## Getting Help

- **Stuck on a bug?** Check existing GitHub Issues
- **Need clarification?** Post in GitHub Discussions
- **Want to chat?** Discord server (coming soon)
- **Found a typo?** PRs welcome!

---

## Performance Tips

- Use React DevTools Profiler to find slow renders
- Monitor bundle size with `npm run build:client`
- Use Redux DevTools to track unnecessary re-renders
- Profile API endpoints with `console.time()` calls

---

**Happy coding! Let's build something legendary.** 🏈

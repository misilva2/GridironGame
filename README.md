# 🏈 Gridiron Legacy

> *From Friday Night Lights to Hall of Fame Glory - Live Every Moment of Your Football Journey*

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.2-61dafb.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-339933.svg)](https://nodejs.org/)

## 🎮 Vision

**Gridiron Legacy** is a next-generation American football career simulator that combines the addictive choice-driven gameplay of *BitLife* with the statistical depth and authenticity of *EA Sports* franchises. Experience the complete journey of a football player - from choosing your high school program to making critical life decisions that shape your path to NFL stardom.

### What Makes Gridiron Legacy Different?

- **📖 Narrative Depth**: Every decision matters. Choose your training focus, handle media controversies, manage relationships, and navigate the complex world of amateur and professional football.
- **📊 EA Sports-Level Simulation**: Deep statistical modeling of player performance, realistic injury systems, team chemistry, and contract negotiations.
- **🎯 Multiple Career Paths**: High school phenoms, college walk-ons, undrafted free agents, international prospects - each path offers unique challenges and opportunities.
- **⚡ Interactive Mini-Games**: Play key moments yourself with Phaser-powered combine drills, crucial plays, and championship drives.
- **🌍 Living World**: Dynamic leagues, realistic team management, coaching changes, and draft classes that evolve year-over-year.

## 🚀 Features

### Core Gameplay Systems

- **Career Mode**: Start your journey at age 14 and experience decades of football life
- **Decision Trees**: 1000+ unique events with meaningful consequences
- **Attribute System**: 40+ skills covering physical, mental, and technical abilities
- **Progression System**: Training camps, film study, mentor relationships, and off-season programs
- **Relationship Management**: Coaches, teammates, family, agents, and media
- **Financial Simulation**: Contracts, endorsements, investments, and lifestyle management

### Game Modes

- **Story Mode**: Guided narrative experience with preset scenarios
- **Sandbox Mode**: Create your ideal prospect and forge your own path
- **Legacy Mode**: Multi-generational dynasties (coming soon)
- **Online Leaderboards**: Compete for the greatest career stats

### Technical Features

- **Cross-Platform**: Web (React) and mobile (React Native) - play seamlessly across devices
- **Cloud Saves**: Never lose your progress with automatic cloud synchronization
- **Mod Support**: JSON-based event and team systems for community content
- **Accessibility**: Full screen reader support, colorblind modes, and customizable UI

## 🛠️ Tech Stack

### Frontend
- **React 18** with **TypeScript** - Type-safe component architecture
- **Redux Toolkit** - Predictable state management for complex game state
- **Phaser 3** - WebGL-powered interactive mini-games and animations
- **Tailwind CSS** - Utility-first styling for rapid UI development
- **Howler.js** - Spatial audio for immersive stadium atmosphere

### Backend
- **Node.js** + **Express** - High-performance REST API
- **PostgreSQL** - Relational data for players, teams, and statistics
- **MongoDB** - Flexible document storage for event trees and narrative content
- **Redis** - Session management and real-time leaderboards
- **TypeORM** - Type-safe database operations

### Infrastructure
- **Docker** - Containerized development and deployment
- **GitHub Actions** - Automated testing and CI/CD pipelines
- **AWS S3** - Cloud save storage and CDN for assets

## 📦 Project Structure

```
gridiron-legacy/
├── client/                  # React frontend application
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── screens/         # Main game screens (Career, Draft, Training)
│   │   ├── systems/         # Game logic (progression, attributes, events)
│   │   ├── store/           # Redux slices and state management
│   │   ├── assets/          # Images, sounds, fonts
│   │   ├── data/            # JSON configuration files
│   │   └── utils/           # Helper functions and utilities
│   └── public/              # Static assets
├── server/                  # Node.js backend API
│   ├── src/
│   │   ├── routes/          # API endpoint definitions
│   │   ├── controllers/     # Request handlers
│   │   ├── models/          # Database schemas (TypeORM/Mongoose)
│   │   ├── services/        # Business logic and calculations
│   │   ├── middleware/      # Auth, validation, error handling
│   │   └── utils/           # Server utilities
│   └── database/            # Migrations and seeds
├── shared/                  # Shared TypeScript types and interfaces
│   └── src/
│       ├── types/           # Game types (Player, Team, Event)
│       ├── enums/           # Shared enumerations
│       └── constants/       # Game constants and configuration
├── docs/                    # Game design documentation
│   ├── GAME_DESIGN.md       # Core mechanics and systems
│   ├── EVENTS_GUIDE.md      # Event creation tutorial
│   └── API_DOCS.md          # Backend API documentation
└── scripts/                 # Build and deployment scripts
```

## 🎯 Getting Started

### Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **PostgreSQL** >= 14
- **MongoDB** >= 6.0
- **Redis** >= 7.0 (optional, for caching)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/misilva2/GridironGame.git
   cd GridironGame
   ```

2. **Install dependencies**
   ```bash
   npm run install:all
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   # Edit .env with your database credentials
   ```

4. **Initialize databases**
   ```bash
   # PostgreSQL
   npm run db:setup:postgres
   
   # MongoDB
   npm run db:setup:mongo
   ```

5. **Start development servers**
   ```bash
   npm run dev
   ```

   The client will be available at `http://localhost:3000`  
   The API will be available at `http://localhost:3001`

### Quick Start with Docker

```bash
docker-compose up -d
npm run dev
```

## 🧪 Development

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage
npm run test:coverage
```

### Linting and Formatting

```bash
# Check for linting issues
npm run lint

# Auto-fix linting issues
npm run lint:fix

# Format code with Prettier
npm run format
```

### Building for Production

```bash
npm run build
npm run start:prod
```

## 🎨 Game Design Philosophy

### Authenticity First
Every system in Gridiron Legacy is grounded in real football mechanics. We simulate combine measurements, 40-yard dash times, vertical jumps, and route-running precision based on actual NFL data distributions.

### Meaningful Choices
No decision is trivial. Choosing to party with teammates before a big game affects your performance. Skipping film study impacts your football IQ. Managing ego versus team chemistry shapes your locker room reputation.

### Emergent Storytelling
While we provide hundreds of hand-crafted events, the combination of systems creates unique stories. A player who focused on speed might struggle with injuries. A media-savvy quarterback might land better endorsements but face locker room jealousy.

### Respect for the Sport
We're building this game because we love football - its strategy, its culture, its life lessons. This isn't just about stats; it's about the grind of training camp, the brotherhood of teammates, and the weight of carrying your city's hopes.

## 🤝 Contributing

We believe the best football game will be built by football fans. Whether you're a developer, designer, or just someone with great ideas for events and storylines, we want your help!

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines on:
- How to submit bug reports and feature requests
- Code style and testing requirements
- Event and content creation workflows
- Community guidelines and code of conduct

### Current Priorities

- [ ] Implement core career progression loop
- [ ] Build college recruitment system
- [ ] Design NFL draft experience
- [ ] Create combine mini-games with Phaser
- [ ] Expand event library (target: 500 unique events for v1.0)
- [ ] Mobile app development with React Native

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by *BitLife*, *Football Manager*, and *Madden NFL*
- Built with love by indie developers who grew up playing backyard football
- Special thanks to our early testers and the open-source game dev community

## 📞 Contact & Community

- **Discord**: [Join our server](https://discord.gg/gridironlegacy) (coming soon)
- **Twitter**: [@GridironLegacy](https://twitter.com/GridironLegacy) (coming soon)
- **Email**: dev@gridironlegacy.com

---

*"Every legend starts with a single decision. What will yours be?"*

**Built with ❤️ by developers who believe football is more than just a game.**
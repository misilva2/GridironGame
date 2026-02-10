# Contributing to Gridiron Legacy

First off, **thank you** for considering contributing to Gridiron Legacy! This game is being built by football fans, for football fans, and every contribution helps create a more authentic and engaging experience.

## 🌟 How Can I Contribute?

### 🐛 Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When creating a bug report, include:

- **Clear title and description**
- **Steps to reproduce** the issue
- **Expected vs. actual behavior**
- **Screenshots** (if applicable)
- **Environment details** (browser, OS, Node version)
- **Game state** (current year, position, team) if relevant

**Example Bug Report:**
```markdown
**Title**: Career stats not updating after playoff games

**Description**: Win/loss records and stats don't update after simulating playoff games in Year 3.

**Steps to Reproduce**:
1. Start career as QB
2. Advance to Year 3 playoffs
3. Simulate divisional round game
4. Check career stats page

**Expected**: Stats should reflect playoff performance
**Actual**: Stats show only regular season totals

**Environment**: Chrome 120, Windows 11, v0.1.0
```

### 💡 Suggesting Features

We love hearing your ideas! Feature suggestions should include:

- **Clear use case** - Why would this enhance gameplay?
- **User stories** - "As a player, I want to..."
- **Similar examples** - Have you seen this in other games?
- **Implementation ideas** - Optional, but helpful!

**Priority Areas for Features:**
- Career events and decision trees
- Realistic player archetypes and playstyles
- Historical teams and legendary players mode
- Advanced statistics and analytics
- Mobile-specific features

### 📝 Writing Game Content

One of the best ways to contribute is creating events, storylines, and flavor text!

#### Event Creation Guide

Events are JSON files in `/client/src/data/events/`. Here's the structure:

```json
{
  "id": "draft_day_call",
  "title": "The Phone Rings",
  "description": "It's draft day. Your phone lights up with an unknown number. Area code checks out - it's an NFL city. Your heart races.",
  "category": "draft",
  "triggers": {
    "careerStage": "draft_eligible",
    "minDraftRank": 1,
    "maxDraftRank": 250
  },
  "choices": [
    {
      "id": "answer_excited",
      "text": "Answer immediately with enthusiasm",
      "effects": {
        "confidence": 5,
        "media_rep": 3
      },
      "outcomes": [
        {
          "weight": 80,
          "text": "The GM welcomes you to the team! You're going to [TEAM]!",
          "results": { "drafted": true }
        },
        {
          "weight": 20,
          "text": "It was just a courtesy call. They wanted to 'get to know you.' Click.",
          "results": { "confidence": -10 }
        }
      ]
    },
    {
      "id": "answer_calm",
      "text": "Take a breath and answer professionally",
      "effects": {
        "composure": 5,
        "professionalism": 3
      },
      "outcomes": [
        {
          "weight": 90,
          "text": "Your calm demeanor impresses the GM. Welcome to [TEAM]!",
          "results": { "drafted": true, "team_chemistry": 5 }
        }
      ]
    },
    {
      "id": "let_ring",
      "text": "Let it go to voicemail - stay composed",
      "effects": {
        "composure": 10
      },
      "outcomes": [
        {
          "weight": 50,
          "text": "They call back immediately. Your cool under pressure sealed the deal.",
          "results": { "drafted": true, "composure": 5 }
        },
        {
          "weight": 50,
          "text": "No voicemail. Was it really them? You'll never know...",
          "results": { "stress": 15 }
        }
      ]
    }
  ]
}
```

**Event Writing Tips:**
- Make choices meaningful with clear trade-offs
- Use realistic scenarios from football history
- Balance probability weights (outcomes should feel fair)
- Add personality - this is someone's story!
- Use placeholder variables: `[TEAM]`, `[COACH]`, `[YEAR]`

### 💻 Code Contributions

#### Development Workflow

1. **Fork the repository** and create your branch from `main`:
   ```bash
   git checkout -b feature/amazing-new-feature
   ```

2. **Make your changes** following our coding standards

3. **Test thoroughly**:
   ```bash
   npm run test
   npm run lint
   ```

4. **Commit with descriptive messages**:
   ```bash
   git commit -m "feat: add rookie contract negotiation system"
   ```
   
   We follow [Conventional Commits](https://www.conventionalcommits.org/):
   - `feat:` New feature
   - `fix:` Bug fix
   - `docs:` Documentation changes
   - `style:` Code style changes (formatting)
   - `refactor:` Code refactoring
   - `test:` Adding or updating tests
   - `chore:` Maintenance tasks

5. **Push to your fork** and submit a pull request

#### Code Style Guidelines

**TypeScript Best Practices:**
```typescript
// ✅ DO: Use explicit types
interface PlayerStats {
  passingYards: number;
  touchdowns: number;
  interceptions: number;
}

function calculateQBRating(stats: PlayerStats): number {
  // Implementation
}

// ❌ DON'T: Use 'any' without justification
function processData(data: any) {
  // Avoid this!
}

// ✅ DO: Use enums for game constants
enum Position {
  QB = 'quarterback',
  RB = 'running_back',
  WR = 'wide_receiver',
}

// ✅ DO: Comment complex game logic
// Calculate draft position value using Jimmy Johnson's trade chart
// with adjustments for positional scarcity in current meta
function calculatePickValue(round: number, pick: number): number {
  // Implementation with clear steps
}
```

**React Component Guidelines:**
```typescript
// ✅ DO: Functional components with TypeScript
interface CareerScreenProps {
  playerId: string;
  season: number;
}

export const CareerScreen: React.FC<CareerScreenProps> = ({ playerId, season }) => {
  const dispatch = useAppDispatch();
  const playerData = useAppSelector(selectPlayerById(playerId));
  
  // Component logic
  
  return (
    <div className="career-screen">
      {/* JSX */}
    </div>
  );
};

// ✅ DO: Extract complex logic into hooks
export const usePlayerProgression = (playerId: string) => {
  // Custom hook logic
};
```

**Game System Architecture:**
- Keep game logic separate from UI components
- Use Redux for global state, React state for UI state
- Prefer pure functions for calculations
- Make systems modular and testable

#### Testing Requirements

All code contributions should include tests:

```typescript
// Example: Testing draft logic
describe('DraftSystem', () => {
  it('should calculate correct draft position based on combine results', () => {
    const player = createMockPlayer({ 
      fortyYardDash: 4.35, 
      vertical: 42,
      position: Position.WR 
    });
    
    const draftPosition = calculateDraftPosition(player);
    
    expect(draftPosition.round).toBe(1);
    expect(draftPosition.overall).toBeLessThan(32);
  });
  
  it('should apply injury concerns to draft stock', () => {
    const injuredPlayer = createMockPlayer({ 
      injuryHistory: [
        { type: 'ACL', year: -1, severity: 'major' }
      ]
    });
    
    const draftPosition = calculateDraftPosition(injuredPlayer);
    
    expect(draftPosition.round).toBeGreaterThan(2);
  });
});
```

## 📋 Pull Request Process

1. **Update documentation** - README, JSDoc comments, etc.
2. **Add/update tests** - Maintain or improve code coverage
3. **Update CHANGELOG.md** - Note your changes
4. **Fill out PR template** - Describe what and why
5. **Link related issues** - Use "Closes #123" syntax
6. **Pass CI checks** - All tests and linting must pass
7. **Request review** - Tag relevant maintainers

### PR Template

```markdown
## Description
Brief description of changes

## Motivation
Why is this change needed? What problem does it solve?

## Changes Made
- Added X feature
- Fixed Y bug
- Refactored Z system

## Testing
How did you test these changes?

## Screenshots
(If applicable)

## Checklist
- [ ] Tests pass locally
- [ ] Code follows style guidelines
- [ ] Documentation updated
- [ ] No console errors or warnings
- [ ] Tested on mobile (if UI changes)
```

## 🎮 Game Design Contributions

### Adding New Positions or Archetypes

When adding new positions or playstyles:

1. Research real-world player archetypes
2. Define attribute requirements
3. Create position-specific events
4. Balance progression curves
5. Add appropriate mini-games or drills

**Example**: Adding a "Dual-Threat QB" archetype:
- Base attributes: High speed + agility, moderate arm strength
- Progression focus: Rush yards unlocks, designed run plays
- Unique events: Read-option decisions, designed keeper TDs
- Balance: Higher injury risk due to rushing

### World Building

Help make the Gridiron Legacy world feel alive:

- **Team creation**: Add fictional teams with unique cultures
- **Coach personalities**: Create memorable coach archetypes
- **Historical moments**: Reference real football history
- **Easter eggs**: Hidden events for superfans
- **Flavor text**: Stadium descriptions, city characteristics

## 🛡️ Code of Conduct

### Our Standards

- **Be respectful** - We're all here because we love football and games
- **Be constructive** - Critique ideas, not people
- **Be patient** - Remember maintainers are volunteers
- **Be inclusive** - Everyone is welcome regardless of skill level
- **Have fun** - We're building a game, not solving world hunger!

### Unacceptable Behavior

- Harassment, trolling, or inflammatory comments
- Publishing others' private information
- Spam or irrelevant self-promotion
- Any conduct violating common sense and decency

## 📚 Resources

### Learning Resources
- [React Docs](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Redux Toolkit](https://redux-toolkit.js.org/)
- [Phaser 3 Examples](https://phaser.io/examples)

### Game Design Inspiration
- [BitLife Wiki](https://bitlife.fandom.com/) - Event structures
- [Football Manager](https://www.footballmanager.com/) - Simulation depth
- [Madden NFL](https://www.ea.com/games/madden-nfl) - Authenticity

### Football Knowledge
- [Pro Football Reference](https://www.pro-football-reference.com/) - Stats and history
- [NFL Combine Results](https://www.nfl.com/combine/) - Measurables data
- [PFF Grades](https://www.pff.com/) - Advanced metrics

## ❓ Questions?

- Check existing [GitHub Discussions](https://github.com/misilva2/GridironGame/discussions)
- Join our Discord server (coming soon)
- Email: dev@gridironlegacy.com

## 🎯 Contributor Recognition

Outstanding contributors will be:
- Listed in our CONTRIBUTORS.md hall of fame
- Credited in game (with permission)
- Given early access to new features
- Invited to design advisement sessions

---

**Remember:** Every Hall of Fame career started with a single play. Your contribution, no matter how small, helps build something special. Let's create the football game we've all been waiting for! 🏈

*"Individual commitment to a group effort - that is what makes a team work." - Vince Lombardi*
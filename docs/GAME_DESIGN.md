# Gridiron Legacy - Game Design Document

## 🎮 Core Game Loop

### Win Condition
Maximize your **Legacy Score** by building a Hall of Fame career through:
- Statistical excellence
- Championships and awards
- Overcoming adversity
- Building lasting relationships
- Creating memorable moments

### Main Gameplay Cycle

1. **Make Decisions** - Choose how to spend your time each week
2. **Train & Develop** - Improve attributes through focused practice
3. **Play Games** - Simulate or play key moments
4. **Navigate Events** - Respond to life situations and challenges
5. **Progress Career** - Advance through high school → college → NFL
6. **Build Legacy** - Accumulate achievements and honors

---

## 📊 Core Systems

### 1. Attribute System

**Physical Attributes** (affect on-field performance)
- Speed: Top-end velocity, deep routes, breakaway ability
- Strength: Power moves, breaking tackles, physicality
- Agility: Change of direction, jukes, lateral movement
- Stamina: Endurance throughout game, fewer mistakes when tired
- Jumping: Contested catches, blocking passes, high-point ability

**Mental Attributes** (affect decision-making and consistency)
- Awareness: Reading defenses, recognizing plays pre-snap
- Intelligence: Learning playbook, adjusting to situations
- Composure: Performance under pressure, clutch moments
- Leadership: Team chemistry, motivating teammates
- Work Ethic: Training efficiency, rate of improvement
- Confidence: Performance consistency, risk-taking

**Position-Specific Attributes**
Each position has 4-6 specialized attributes (e.g., QB has throw power, accuracy, play action)

**Attribute Development**
- Base progression rate determined by Development Trait
- Modified by training choices, work ethic, coaching
- Peak at different ages based on position
- Decline begins after prime years

### 2. Career Progression

**High School (Ages 14-17)**
- Build foundation of skills
- Get recruited by colleges
- Small-town hero vs. big school prospect paths
- First taste of media attention

**College (Ages 18-21)**
- Declare for draft or stay for development
- Balance academics and football
- NIL deals and endorsements
- National championship opportunities

**NFL Draft**
- Combine performance affects draft stock
- Team interviews and personality tests
- Draft day experience
- Rookie contract negotiations

**NFL Career**
- Prove yourself as rookie
- Earn starting role
- Build reputation and legacy
- Contract negotiations and team changes
- Eventually decline and retirement

**Post-Career**
- Hall of Fame voting
- Legacy evaluation
- Career retrospectives

### 3. Event System

**Event Categories**
- **Career Events**: Draft day, contract negotiations, team changes
- **Training Events**: Offseason workouts, film study, mentor relationships
- **Personal Events**: Family, relationships, off-field interests
- **Team Events**: Locker room dynamics, coaching changes
- **Media Events**: Interviews, controversies, endorsements
- **Financial Events**: Investments, contracts, lifestyle choices
- **Injury Events**: Dealing with setbacks, rehab decisions
- **Special Events**: Unique once-per-career moments

**Event Structure**
```
Event Trigger → Description → Choices (2-4 options)
                                 ↓
                          Immediate Effects
                                 ↓
                      Probabilistic Outcomes
                                 ↓
                        Long-term Consequences
```

**Choice Design Philosophy**
- No "right" answer - trade-offs and opportunity costs
- Choices reflect different playstyles (balanced, aggressive, cautious)
- Some choices require specific attributes or conditions
- Outcomes weighted by realism, not pure randomness

### 4. Relationship System

**Relationship Types**
- Coaches (affects playing time, development, team fit)
- Teammates (chemistry, mentorship, rivalry)
- Family (support system, distractions, pressure)
- Agents (contract advice, endorsement deals)
- Media (public perception, endorsement opportunities)
- Romantic Partners (happiness, distractions, motivation)

**Relationship Mechanics**
- Scale: -100 (hostile) to +100 (devoted)
- Affected by choices, performance, time spent
- Relationships decay without attention
- Different personalities react differently to same actions

### 5. Simulation vs. Interactive Play

**Full Simulation**
- Quick week-by-week progression
- Outcome based on attributes + randomness + team strength
- Stat generation using realistic distributions

**Key Moments (Phaser Mini-games)**
- Critical plays you control directly
- Combine drills (40-yard dash, vertical jump, etc.)
- Game-winning drives
- Championship moments
- Draft day interviews

### 6. Financial System

**Income Sources**
- Contracts (rookie scale → veteran deals → mega-contracts)
- Endorsements (based on performance + fame + position)
- Appearance fees
- NIL deals (college)

**Expenses**
- Lifestyle choices (house, cars, entourage)
- Training (personal coaches, nutritionists)
- Agent fees
- Taxes (simplified)

**Investments**
- Real estate
- Businesses
- Stocks (abstract system)
- Risk vs. reward decisions

---

## 🎯 Position-Specific Gameplay

### Quarterback
**Playstyle**: Leadership and decision-making focus
**Key Stats**: Passing yards, TDs, INTs, completion %, QB rating
**Unique Mechanics**: 
- Reading defenses pre-snap
- Audible system in key moments
- "Field General" leadership events

### Running Back
**Playstyle**: Explosive plays and durability management
**Key Stats**: Rushing yards, YPC, TDs, fumbles
**Unique Mechanics**:
- Vision-based running mini-games
- Shorter career arc (high risk of decline)
- Physical running vs. elusive styles

### Wide Receiver
**Playstyle**: Big plays and consistency
**Key Stats**: Receptions, yards, TDs, drops
**Unique Mechanics**:
- Route-running mini-games
- Contested catch moments
- WR1 vs. complementary role dynamics

*(Other positions follow similar structure)*

---

## 🏆 Achievement System

**Categories**
1. **Statistical Milestones** - Reach career/season stat thresholds
2. **Awards** - MVP, All-Pro, Pro Bowl, Championships
3. **Career Path** - Unique journey achievements (undrafted to Pro Bowl, etc.)
4. **Special** - Easter eggs and unique situations
5. **Secret** - Hidden achievements for exploration

**Rarity Tiers**
- **Common** (60%+): Routine career milestones
- **Rare** (20-25%): Significant accomplishments
- **Epic** (5-10%): Elite player achievements
- **Legendary** (<5%): All-time great moments

---

## 🎲 Randomness & Balance

### RNG Philosophy
"Randomness creates stories, not frustration"

**Heavy RNG (70%+ random)**
- Injury occurrence (but preventable through choices)
- Event triggering (but weighted by context)
- Draft position (Combine performance influences)

**Medium RNG (40-60%)**
- Game performance variation
- Event outcome selection
- Relationship changes

**Low RNG (20-30%)**
- Attribute development
- Career trajectory
- Hall of Fame voting

**No RNG**
- Immediate choice effects
- Contract calculations
- Legacy score formula

### Difficulty Scaling
- **Rookie**: Forgiving attribute development, easier to reach Hall of Fame
- **Pro**: Balanced experience
- **All-Pro**: Slower development, more competition
- **Hall of Fame**: Realistic difficulty, must be truly elite

---

## 📈 Progression Curves

### Overall Rating Calculation
Weighted average of attributes based on position
- QB: 40% passing skills, 30% mental, 20% physical, 10% intangibles
- RB: 50% physical, 30% skill, 20% mental
- *(Varies by position)*

### Development Traits
- **Superstar** (2%): Rapid growth, late peak (age 32+)
- **Star** (10%): Above-average development, normal peak
- **Impact** (25%): Slightly faster development
- **Normal** (55%): Standard progression
- **Project** (5%): Slow initial growth, may break out late
- **Bust** (3%): Never reaches potential (avoidable with right choices)

### Age Curves by Position
```
QB:   ────/‾‾‾‾‾‾‾\___
      18  23   31   38

RB:   ___/‾‾‾\________
      18 23 27    33

WR:   ___/‾‾‾‾‾\______
      18  25  30   35
```

---

## 🎨 Narrative Design Pillars

### 1. Authenticity
Every system grounded in real football knowledge
- Combine measurements based on NFL data
- Salary cap and contract structures mirror reality
- Injury types and recovery times researched
- Draft value charts based on actual team behavior

### 2. Choice & Consequence
No throwaway decisions
- Training focus → attribute growth
- Media statements → public perception
- Money management → late-career security
- Relationship investment → career opportunities

### 3. Emergent Stories
Systems combine to create unique narratives
- Injury + poor financial choices = desperate comeback
- High confidence + low awareness = interception-prone gunslinger
- Great leadership + losing team = beloved franchise player

### 4. Respect for Grind
Success requires sustained effort
- No shortcuts to Hall of Fame
- Work ethic matters as much as talent
- Overcoming adversity builds legacy
- Championships earned, not given

---

## 💡 Future Systems (Post-Launch)

- **Legacy Mode**: Play as your son/daughter
- **Coaching Career**: Transition to coaching after retirement
- **GM Mode**: Team management simulator
- **Historical Players**: Play iconic careers
- **Multiplayer Leaderboards**: Compete for career stats
- **Custom Events**: User-generated content
- **Mobile Companion App**: Manage career on-the-go

---

*"The difference between a good player and a great player is dedication to the details. We're building a game that respects both the sport and the player."*

**Game Version**: 0.1.0 Alpha
**Last Updated**: 2026-02-10

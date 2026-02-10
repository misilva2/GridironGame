# Events Creation Guide

## 📝 Creating Compelling Events

Events are the heart of Gridiron Legacy's narrative experience. This guide will help you create meaningful, balanced, and engaging events that respect the player's agency and create memorable stories.

---

## Event Anatomy

Every event consists of:
1. **Trigger Conditions** - When does this event fire?
2. **Narrative Setup** - What's happening?
3. **Choices** - What can the player do?
4. **Outcomes** - What are the consequences?

---

## Writing Great Event Narrative

### Hook the Player Immediately
```
❌ BAD: "You have a decision to make about training."
✅ GOOD: "Your alarm goes off at 5:00 AM. The weight room awaits, but your body screams for rest after yesterday's brutal practice."
```

### Show, Don't Tell
```
❌ BAD: "Your coach is angry."
✅ GOOD: "Coach slams his clipboard. 'That's the third blown coverage this week!' The locker room goes silent."
```

### Use Sensory Details
- Stadium atmosphere: crowd noise, field conditions, weather
- Physical feelings: exhaustion, adrenaline, pain
- Emotional beats: pride, frustration, fear, joy

---

## Designing Meaningful Choices

### The "No Wrong Answer" Principle
Every choice should have both benefits and drawbacks.

**Example: Contract Negotiation**
```json
{
  "choices": [
    {
      "text": "Demand maximum money - you're worth it",
      "effects": { "money": 5000000, "confidence": 10 },
      "outcomes": [
        { "weight": 70, "text": "You got paid! But the front office questions your team-first mentality.", 
          "results": { "coachRelationship": -15 } }
      ]
    },
    {
      "text": "Take a team-friendly deal for championship pieces",
      "effects": { "money": 3000000, "teamChemistry": 20 },
      "outcomes": [
        { "weight": 80, "text": "Your teammates respect the sacrifice. The GM promises to build a contender.",
          "results": { "coachRelationship": 20, "happiness": 10 } }
      ]
    }
  ]
}
```

**Both choices are valid** - depends on player values and situation.

### The Three-Choice Sweet Spot
- **2 choices**: Can feel limiting
- **3 choices**: Perfect balance - offers variety without overwhelming
- **4+ choices**: Reserve for complex, major decisions

### Choice Archetypes

**The Balanced Approach**
- Middle-ground option
- Lowest risk, moderate rewards
- Appeals to cautious players

**The Aggressive Play**
- High risk, high reward
- Requires confidence/attributes
- Appeals to bold players

**The Thoughtful Route**
- Requires intelligence/awareness
- Lower immediate payoff, better long-term
- Appeals to strategic players

---

## Triggering Events

### Use Specificity for Immersion

**Generic (Boring)**
```json
{
  "triggers": {
    "minAge": 20
  }
}
```

**Specific (Engaging)**
```json
{
  "triggers": {
    "careerStage": "college",
    "yearInCareer": 3,
    "season": "offseason",
    "minOverall": 75,
    "positions": ["QB", "RB", "WR"]
  }
}
```

### Common Trigger Patterns

**Position-Specific Events**
```json
{
  "triggers": { "positions": ["QB"], "careerStage": "rookie" }
}
```
*Example: Learning to read NFL defenses*

**Performance-Based Events**
```json
{
  "triggers": { "minOverall": 85, "allProSelections": 3 }
}
```
*Example: Endorsement deals for elite players*

**Narrative Sequencing**
```json
{
  "triggers": { 
    "customConditions": { "completedEvent": "high_school_championship" }
  }
}
```
*Example: Callback to earlier career moment*

---

## Outcome Design

### Probability Weighting

Use **realistic probabilities**, not game-y 50/50 splits.

**Likely Positive Outcome** (70-80%)
```json
{
  "weight": 75,
  "text": "Your hard work pays off. Scouts take notice.",
  "results": { "awareness": 5, "draftStock": 10 }
}
```

**Unlikely Negative Outcome** (10-20%)
```json
{
  "weight": 15,
  "text": "You push too hard and strain your hamstring.",
  "results": { "injure": { "type": "hamstring", "weeks": 2 } }
}
```

**Rare Exceptional Outcome** (5-10%)
```json
{
  "weight": 10,
  "text": "You have a breakthrough moment. Elite coaches call your agent.",
  "results": { 
    "throwPower": 10, 
    "confidence": 15,
    "unlockAchievement": "phenom_status" 
  }
}
```

### Cascading Consequences

Great events trigger future events.

```json
{
  "results": {
    "confidence": 20,
    "triggerEvent": "media_attention_firsttime"
  }
}
```

---

## Event Categories & Examples

### 1. Training Events

**Focus**: Attribute development, work ethic, injury risk

**Example: "Film Room or Field Work?"**
```json
{
  "id": "training_offseason_choice",
  "title": "Offseason Priorities",
  "description": "You have the whole offseason to improve. Your agent suggests film study to boost your football IQ, but part of you wants to focus on physical conditioning.",
  "choices": [
    {
      "text": "Hit the gym hard - get stronger and faster",
      "effects": { "workEthic": 5 },
      "outcomes": [
        { 
          "weight": 70, 
          "text": "Your speed and strength improve noticeably.",
          "results": { "speed": 3, "strength": 3 }
        }
      ]
    },
    {
      "text": "Study film religiously - master the mental game",
      "effects": { "workEthic": 5 },
      "outcomes": [
        {
          "weight": 70,
          "text": "Watching tape reveals patterns you never noticed. Your reads are sharper.",
          "results": { "awareness": 5, "intelligence": 3 }
        }
      ]
    },
    {
      "text": "Balance both - work smart and hard",
      "effects": { "workEthic": 3 },
      "outcomes": [
        {
          "weight": 60,
          "text": "You make progress on all fronts, though not exceptional in any area.",
          "results": { "speed": 2, "awareness": 2, "stamina": 1 }
        }
      ]
    }
  ]
}
```

### 2. Personal Life Events

**Focus**: Happiness, relationships, money management

**Example: "Parents Want to Move In"**
```json
{
  "id": "family_support_request",  
  "title": "Family Needs Help",
  "description": "Your parents call. Money's been tight since dad's injury. They're struggling with the mortgage. You just signed your first big contract.",
  "choices": [
    {
      "text": "Pay off their house completely ($150,000)",
      "requirements": { "minMoney": 150000 },
      "effects": { "money": -150000, "happiness": 20 },
      "outcomes": [
        {
          "weight": 100,
          "text": "Your parents cry tears of joy. They've sacrificed everything for your dream.",
          "results": { "relationships": { "mother": 50, "father": 50 } }
        }
      ]
    },
    {
      "text": "Help with monthly payments ($2,000/month)",
      "requirements": { "minMoney": 10000 },
      "effects": { "money": -2000, "happiness": 10 },
      "outcomes": [
        {
          "weight": 90,
          "text": "They're grateful for the help. It eases the burden significantly.",
          "results": { "relationships": { "mother": 25, "father": 25 } }
        }
      ]
    },
    {
      "text": "Explain you need to be financially responsible first",
      "effects": { "happiness": -15 },
      "outcomes": [
        {
          "weight": 60,
          "text": "They understand, but you can hear the disappointment in their voices.",
          "results": { "relationships": { "mother": -20, "father": -20 }, "confidence": -5 }
        },
        {
          "weight": 40,
          "text": "They're upset. 'We gave you everything!' Click. The line goes dead.",
          "results": { "relationships": { "mother": -40, "father": -40 }, "happiness": -25 }
        }
      ]
    }
  ]
}
```

### 3. Career Moment Events

**Focus**: Major life decisions, defining moments

**Example: "Draft Day Call"** *(see CONTRIBUTING.md for full example)*

### 4. Media Events

**Focus**: Public perception, endorsements, controversy

### 5. Injury Events

**Focus**: Recovery decisions, mental strength, career concerns

---

## Best Practices

### ✅ DO:
- Write from second-person perspective ("You..." not "The player...")
- Use concrete details (specific people, places, sensations)
- Make outcomes feel earned based on player choices
- Reference past events and career history when possible
- Include rare exceptional outcomes (5-10% chance)

### ❌ DON'T:
- Create no-brainer "correct" choices
- Use outcome probabilities that feel unfair (90% chance of injury, etc.)
- Write events that ignore the player's position or situation
- Make every choice equally weighted (mix up 2, 3, and 4 choice events)
- Forget to test trigger conditions

---

## Testing Your Event

### Checklist:
- [ ] Triggers match intended career stage and situation
- [ ] Narrative is engaging and specific
- [ ] All choices feel viable (no obvious "wrong" answer)
- [ ] Outcome probabilities sum to 100 per choice
- [ ] Effects and results make gameplay sense
- [ ] Grammar and spelling are correct
- [ ] Event reads well on mobile screens (keep descriptions under 150 words)

---

## Contributing Your Events

1. Create JSON file in `/client/src/data/events/`
2. Follow naming convention: `category_shortname.json`
3. Test triggers in-game to verify firing conditions
4. Submit PR with event description in commit message
5. Tag with `event-content` label

**We're building a library of hundreds of events** - every contribution helps create a richer, more replayable experience!

---

*"Every great game is made of a thousand small stories. You're helping us write them."*

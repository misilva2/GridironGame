/**
 * Game Event Type Definitions
 * 
 * Events are the narrative backbone of Gridiron Legacy.
 * Every decision shapes your path.
 */

export interface GameEvent {
  id: string;
  
  // Basic Info
  title: string;
  description: string;
  category: EventCategory;
  
  // Triggers - when does this event fire?
  triggers: EventTriggers;
  
  // Choices the player can make
  choices: EventChoice[];
  
  // Metadata
  rarity?: number; // 0-100, how rare is this event
  oneTime?: boolean; // Can only happen once per career
  repeatable?: boolean;
  
  // Visual/Audio
  image?: string;
  sound?: string;
}

export interface EventTriggers {
  // Career Stage
  careerStage?: 'high_school' | 'college' | 'draft' | 'rookie' | 'veteran' | 'decline';
  
  // Age
  minAge?: number;
  maxAge?: number;
  
  // Position
  positions?: string[];
  
  // Stats/Attributes
  minOverall?: number;
  maxOverall?: number;
  minAttribute?: { attribute: string; value: number };
  
  // Situation
  currentTeam?: string[];
  currentLeague?: string;
  injuryStatus?: boolean;
  
  // Draft
  minDraftRank?: number;
  maxDraftRank?: number;
  
  // Relationships
  coachRelationship?: { min?: number; max?: number };
  
  // Time
  week?: number;
  season?: 'preseason' | 'regular' | 'playoffs' | 'offseason';
  
  // Custom conditions
  customConditions?: Record<string, any>;
}

export interface EventChoice {
  id: string;
  text: string;
  
  // Requirements to see this choice
  requirements?: {
    minAttribute?: { attribute: string; value: number };
    minMoney?: number;
    relationship?: { person: string; min: number };
  };
  
  // Immediate effects (guaranteed)
  effects?: EventEffects;
  
  // Possible outcomes (probabilistic)
  outcomes: EventOutcome[];
}

export interface EventEffects {
  // Attribute changes
  attributeChanges?: Record<string, number>;
  
  // Life stats
  happiness?: number;
  health?: number;
  money?: number;
  fame?: number;
  
  // Relationships
  relationshipChanges?: Record<string, number>;
  
  // Career
  suspend?: number; // weeks
  injure?: { type: string; weeks: number };
  retire?: boolean;
}

export interface EventOutcome {
  weight: number; // Probability weight (e.g., 80 = 80%)
  text: string; // Description of what happens
  
  // Results of this outcome
  results: EventEffects & {
    unlockAchievement?: string;
    triggerEvent?: string; // Chain to another event
    drafted?: boolean;
    teamChange?: { team: string; league: string };
  };
}

export type EventCategory = 
  | 'career' | 'training' | 'personal' | 'team' 
  | 'media' | 'financial' | 'draft' | 'injury' 
  | 'relationship' | 'special';

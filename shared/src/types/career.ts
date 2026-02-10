/**
 * Career Type Definitions
 */

export interface Career {
  id: string;
  playerId: string;
  
  startDate: string;
  currentYear: number;
  currentSeason: Season;
  
  // Historical Data
  seasonHistory: SeasonRecord[];
  achievements: Achievement[];
  majorEvents: MajorEvent[];
  
  // Career Highlights
  careerHighs: CareerHighlights;
  
  // Awards & Honors
  awards: Award[];
  allProSelections: number;
  proBowlSelections: number;
  mvpAwards: number;
  championships: number;
  
  // Legacy
  legacyScore: number; // 0-100
  hallOfFameEligible: boolean;
  hallOfFameInducted: boolean;
  hallOfFameYear?: number;
  
  // Metadata
  createdAt: string;
  updatedAt: string;
}

export interface SeasonRecord {
  year: number;
  age: number;
  team: string;
  league: string;
  position: string;
  
  gamesPlayed: number;
  gamesStarted: number;
  
  stats: Record<string, number>;
  awards: string[];
  
  teamRecord: {
    wins: number;
    losses: number;
    ties?: number;
  };
  
  playoffAppearance: boolean;
  championshipWon: boolean;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  category: AchievementCategory;
  rarity: AchievementRarity;
  
  unlockedAt: string;
  seasonYear?: number;
  
  icon?: string;
  legacyPoints: number;
}

export interface MajorEvent {
  id: string;
  year: number;
  week?: number;
  
  title: string;
  description: string;
  type: EventType;
  impact: EventImpact;
  
  attributes?: EventAttributes;
}

export interface CareerHighlights {
  // Single Game
  passingYardsGame?: { value: number; opponent: string; date: string };
  rushingYardsGame?: { value: number; opponent: string; date: string };
  receivingYardsGame?: { value: number; opponent: string; date: string };
  touchdownsGame?: { value: number; opponent: string; date: string };
  
  // Single Season
  passingYardsSeason?: { value: number; year: number; team: string };
  rushingYardsSeason?: { value: number; year: number; team: string };
  receivingYardsSeason?: { value: number; year: number; team: string };
  touchdownsSeason?: { value: number; year: number; team: string };
  
  // Career Totals (dynamically calculated)
  careerPassingYards?: number;
  careerRushingYards?: number;
  careerReceivingYards?: number;
  careerTouchdowns?: number;
}

export interface Award {
  name: string;
  year: number;
  league: string;
  description?: string;
}

export type Season = 'preseason' | 'regular' | 'playoffs' | 'offseason';

export type AchievementCategory = 
  | 'stats' | 'awards' | 'career' | 'special' | 'secret';

export type AchievementRarity = 
  | 'common' | 'rare' | 'epic' | 'legendary';

export type EventType = 
  | 'draft' | 'signing' | 'trade' | 'injury' | 'award' 
  | 'milestone' | 'retirement' | 'controversy' | 'personal';

export type EventImpact = 'positive' | 'negative' | 'neutral' | 'mixed';

export interface EventAttributes {
  happinessChange?: number;
  moneyChange?: number;
  fameChange?: number;
  attributeChanges?: Record<string, number>;
}

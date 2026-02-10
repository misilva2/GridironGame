/**
 * Player Type Definitions
 */

export interface Player {
  id: string;
  userId?: string; // Associated user account
  
  // Basic Info
  firstName: string;
  lastName: string;
  age: number;
  birthdate: string;
  hometown: string;
  
  // Position & League
  position: PlayerPosition;
  currentTeam: string | null;
  currentLeague: League;
  
  // Core Attributes
  attributes: PlayerAttributes;
  
  // Physical Measurements
  measurements: PhysicalMeasurements;
  
  // Career Stats
  stats: CareerStats;
  
  // Progression
  overallRating: number; // 0-100
  potential: number; // 0-100
  developmentTrait: DevelopmentTrait;
  yearInCareer: number;
  
  // Life Simulation
  money: number;
  happiness: number; // 0-100
  health: number; // 0-100
  fame: number; // 0-100
  
  // Relationships
  relationships: Record<string, number>; // name -> relationship score (-100 to 100)
  
  // Status Flags
  injuryStatus: Injury | null;
  suspended: boolean;
  retired: boolean;
  
  // Metadata
  createdAt: string;
  updatedAt: string;
}

export interface PlayerAttributes {
  // Physical
  speed: number;
  strength: number;
  agility: number;
  stamina: number;
  jumping: number;
  
  // Mental
  awareness: number;
  intelligence: number;
  composure: number;
  leadership: number;
  workEthic: number;
  confidence: number;
  
  // Position-Specific (optional based on position)
  // QB
  throwPower?: number;
  throwAccuracy?: number;
  playAction?: number;
  deepBall?: number;
  
  // RB/WR
  catching?: number;
  routeRunning?: number;
  carrying?: number;
  
  // Defense
  tackling?: number;
  coverage?: number;
  passRush?: number;
  blockShedding?: number;
}

export interface PhysicalMeasurements {
  height: number; // inches
  weight: number; // pounds
  fortyYardDash?: number; // seconds
  vertical?: number; // inches
  broadJump?: number; // inches
  threeCone?: number; // seconds
  shuttle?: number; // seconds
  benchPress?: number; // reps at 225lbs
}

export interface CareerStats {
  // Universal
  gamesPlayed: number;
  gamesStarted: number;
  
  // Passing (QB)
  passingAttempts?: number;
  passingCompletions?: number;
  passingYards?: number;
  passingTDs?: number;
  interceptions?: number;
  sacks?: number;
  
  // Rushing (RB/QB)
  rushingAttempts?: number;
  rushingYards?: number;
  rushingTDs?: number;
  fumbles?: number;
  
  // Receiving (WR/TE/RB)
  targets?: number;
  receptions?: number;
  receivingYards?: number;
  receivingTDs?: number;
  drops?: number;
  
  // Defense
  tackles?: number;
  tacklesForLoss?: number;
  sacksRecorded?: number;
  interceptionsCaught?: number;
  passDeflections?: number;
  forcedFumbles?: number;
}

export interface Injury {
  type: InjuryType;
  severity: InjurySeverity;
  weeksRemaining: number;
  isPermanent: boolean;
  attributeEffects?: Partial<PlayerAttributes>;
}

export type PlayerPosition = 
  | 'QB' | 'RB' | 'FB' | 'WR' | 'TE' | 'OT' | 'OG' | 'C'
  | 'DE' | 'DT' | 'OLB' | 'ILB' | 'CB' | 'FS' | 'SS'
  | 'K' | 'P';

export type League = 'high_school' | 'college' | 'nfl' | null;

export type DevelopmentTrait = 'superstar' | 'star' | 'impact' | 'normal' | 'project' | 'bust';

export type InjuryType = 
  | 'ankle' | 'knee' | 'acl' | 'mcl' | 'meniscus'
  | 'shoulder' | 'elbow' | 'wrist' | 'hand'
  | 'concussion' | 'back' | 'hamstring' | 'groin'
  | 'achilles' | 'foot' | 'broken_bone';

export type InjurySeverity = 'minor' | 'moderate' | 'major' | 'career_ending';

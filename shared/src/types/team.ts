/**
 * Team Type Definitions
 */

export interface Team {
  id: string;
  name: string;
  abbreviation: string;
  city: string;
  
  league: 'high_school' | 'college' | 'nfl';
  conference?: string;
  division?: string;
  
  // Team Characteristics
  prestige: number; // 0-100
  facilities: number; // 0-100
  fanBase: number; // 0-100
  
  // Financial
  salary_cap?: number;
  marketSize: 'small' | 'medium' | 'large';
  
  // Colors & Branding
  primaryColor: string;
  secondaryColor: string;
  logo?: string;
  
  // Stadium
  stadium: Stadium;
  
  // Coaching Staff
  headCoach: Coach;
  
  // Metadata
  founded?: number;
  championships?: number;
}

export interface Stadium {
  name: string;
  capacity: number;
  surface: 'grass' | 'turf';
  dome: boolean;
  location: string;
}

export interface Coach {
  name: string;
  age: number;
  
  // Coaching Style
  offensiveSystem: OffensiveSystem;
  defensiveSystem: DefensiveSystem;
  
  // Personality Traits
  playerDevelopment: number; // 0-100
  motivation: number;
  discipline: number;
  innovation: number;
  
  // Record
  careerWins: number;
  careerLosses: number;
  championships: number;
  
  // Relationship with player
  relationship?: number; // -100 to 100
}

export type OffensiveSystem = 
  | 'spread' | 'west_coast' | 'pro_style' | 'run_heavy' 
  | 'air_raid' | 'option' | 'pistol';

export type DefensiveSystem = 
  | '4-3' | '3-4' | 'nickel' | 'dime' 
  | 'zone_blitz' | 'man_coverage' | 'hybrid';

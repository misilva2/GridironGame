import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../index';

/**
 * Player State Slice
 * 
 * The heart of the game - everything about your player's current state.
 * Physical attributes, skills, relationships, and the intangibles that
 * make a player great (or hold them back).
 */

export interface PlayerAttributes {
  // Physical
  speed: number; // 0-100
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
  
  // Position-specific (QB example)
  throwPower?: number;
  throwAccuracy?: number;
  playAction?: number;
  deepBall?: number;
}

export interface PlayerStats {
  // Career totals
  gamesPlayed: number;
  gamesStarted: number;
  
  // Positional stats (expandable based on position)
  passingYards?: number;
  passingTDs?: number;
  interceptions?: number;
  rushingYards?: number;
  rushingTDs?: number;
  receptions?: number;
  receivingYards?: number;
  receivingTDs?: number;
}

export interface PlayerState {
  id: string;
  firstName: string;
  lastName: string;
  age: number;
  position: string;
  
  // Core attributes
  attributes: PlayerAttributes;
  
  // Career stats
  stats: PlayerStats;
  
  // Current situation
  currentTeam: string | null;
  currentLeague: 'high_school' | 'college' | 'nfl' | null;
  yearInCareer: number;
  
  // Progression
  overallRating: number;
  potential: number;
  developmentTrait: 'superstar' | 'star' | 'impact' | 'normal' | 'project';
  
  // Life simulation
  money: number;
  happiness: number;
  health: number;
  relationships: Record<string, number>; // name -> relationship score
  
  // Flags
  injuryStatus: string | null;
  suspended: boolean;
  retired: boolean;
}

const initialState: PlayerState = {
  id: '',
  firstName: '',
  lastName: '',
  age: 14,
  position: 'QB',
  
  attributes: {
    speed: 50,
    strength: 50,
    agility: 50,
    stamina: 50,
    jumping: 50,
    awareness: 50,
    intelligence: 50,
    composure: 50,
    leadership: 50,
    workEthic: 50,
    throwPower: 50,
    throwAccuracy: 50,
    playAction: 50,
    deepBall: 50,
  },
  
  stats: {
    gamesPlayed: 0,
    gamesStarted: 0,
    passingYards: 0,
    passingTDs: 0,
    interceptions: 0,
  },
  
  currentTeam: null,
  currentLeague: null,
  yearInCareer: 0,
  
  overallRating: 50,
  potential: 75,
  developmentTrait: 'normal',
  
  money: 0,
  happiness: 80,
  health: 100,
  relationships: {},
  
  injuryStatus: null,
  suspended: false,
  retired: false,
};

export const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    createPlayer: (state, action: PayloadAction<Partial<PlayerState>>) => {
      return { ...state, ...action.payload, id: crypto.randomUUID() };
    },
    
    updateAttribute: (
      state,
      action: PayloadAction<{ attribute: keyof PlayerAttributes; delta: number }>
    ) => {
      const { attribute, delta } = action.payload;
      const currentValue = state.attributes[attribute] ?? 50;
      state.attributes[attribute] = Math.max(0, Math.min(100, currentValue + delta));
      
      // Recalculate overall rating when attributes change
      // (Simplified - would use position-specific weights in production)
      const values = Object.values(state.attributes).filter((v): v is number => v !== undefined);
      state.overallRating = Math.round(values.reduce((a, b) => a + b, 0) / values.length);
    },
    
    updateStats: (state, action: PayloadAction<Partial<PlayerStats>>) => {
      state.stats = { ...state.stats, ...action.payload };
    },
    
    advanceYear: (state) => {
      state.age += 1;
      state.yearInCareer += 1;
    },
    
    updateMoney: (state, action: PayloadAction<number>) => {
      state.money += action.payload;
    },
    
    updateHappiness: (state, action: PayloadAction<number>) => {
      state.happiness = Math.max(0, Math.min(100, state.happiness + action.payload));
    },
    
    updateHealth: (state, action: PayloadAction<number>) => {
      state.health = Math.max(0, Math.min(100, state.health + action.payload));
    },
    
    setInjury: (state, action: PayloadAction<string | null>) => {
      state.injuryStatus = action.payload;
      if (action.payload) {
        state.health = Math.max(state.health - 20, 10);
      }
    },
    
    signWithTeam: (state, action: PayloadAction<{ team: string; league: PlayerState['currentLeague'] }>) => {
      state.currentTeam = action.payload.team;
      state.currentLeague = action.payload.league;
    },
    
    retire: (state) => {
      state.retired = true;
      state.currentTeam = null;
    },
  },
});

export const {
  createPlayer,
  updateAttribute,
  updateStats,
  advanceYear,
  updateMoney,
  updateHappiness,
  updateHealth,
  setInjury,
  signWithTeam,
  retire,
} = playerSlice.actions;

// Selectors
export const selectPlayer = (state: RootState) => state.player;
export const selectPlayerAttributes = (state: RootState) => state.player.attributes;
export const selectPlayerStats = (state: RootState) => state.player.stats;
export const selectOverallRating = (state: RootState) => state.player.overallRating;

export default playerSlice.reducer;

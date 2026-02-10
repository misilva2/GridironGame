import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../index';

/**
 * Career State Slice
 * 
 * The story of your journey - achievements, history, memorable moments.
 * This is what gets etched into the Hall of Fame.
 */

export interface SeasonStats {
  year: number;
  age: number;
  team: string;
  league: string;
  gamesPlayed: number;
  stats: Record<string, number>;
  awards: string[];
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  unlockedAt: string; // ISO date
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
}

export interface MajorEvent {
  id: string;
  year: number;
  title: string;
  description: string;
  type: 'draft' | 'signing' | 'injury' | 'award' | 'retirement' | 'milestone';
  impact: 'positive' | 'negative' | 'neutral';
}

export interface CareerState {
  startDate: string; // ISO date
  currentYear: number;
  
  // Historical records
  seasonHistory: SeasonStats[];
  achievements: Achievement[];
  majorEvents: MajorEvent[];
  
  // Career highlights
  careerHighs: {
    passingYardsSeason?: number;
    passingYardsGame?: number;
    touchdownsSeason?: number;
    touchdownsGame?: number;
  };
  
  // Awards and honors
  allProSelections: number;
  proWowlSelections: number;
  mvpAwards: number;
  championships: number;
  
  // Legacy
  hallOfFameEligible: boolean;
  hallOfFameInducted: boolean;
  legacyScore: number; // 0-100, determines HOF chances
}

const initialState: CareerState = {
  startDate: new Date().toISOString(),
  currentYear: 0,
  
  seasonHistory: [],
  achievements: [],
  majorEvents: [],
  
  careerHighs: {},
  
  allProSelections: 0,
  proWowlSelections: 0,
  mvpAwards: 0,
  championships: 0,
  
  hallOfFameEligible: false,
  hallOfFameInducted: false,
  legacyScore: 0,
};

export const careerSlice = createSlice({
  name: 'career',
  initialState,
  reducers: {
    advanceCareerYear: (state) => {
      state.currentYear += 1;
    },
    
    addSeasonStats: (state, action: PayloadAction<SeasonStats>) => {
      state.seasonHistory.push(action.payload);
      
      // Update career highs
      const stats = action.payload.stats;
      if (stats.passingYards && (!state.careerHighs.passingYardsSeason || stats.passingYards > state.careerHighs.passingYardsSeason)) {
        state.careerHighs.passingYardsSeason = stats.passingYards;
      }
      // ... similar logic for other stats
    },
    
    unlockAchievement: (state, action: PayloadAction<Achievement>) => {
      if (!state.achievements.find(a => a.id === action.payload.id)) {
        state.achievements.push(action.payload);
        
        // Achievements contribute to legacy
        const legacyBonus = {
          common: 1,
          rare: 3,
          epic: 7,
          legendary: 15,
        }[action.payload.rarity];
        
        state.legacyScore = Math.min(100, state.legacyScore + legacyBonus);
      }
    },
    
    addMajorEvent: (state, action: PayloadAction<MajorEvent>) => {
      state.majorEvents.push(action.payload);
    },
    
    awardHonor: (state, action: PayloadAction<'all-pro' | 'pro-bowl' | 'mvp' | 'championship'>) => {
      switch (action.payload) {
        case 'all-pro':
          state.allProSelections += 1;
          state.legacyScore = Math.min(100, state.legacyScore + 5);
          break;
        case 'pro-bowl':
          state.proWowlSelections += 1;
          state.legacyScore = Math.min(100, state.legacyScore + 2);
          break;
        case 'mvp':
          state.mvpAwards += 1;
          state.legacyScore = Math.min(100, state.legacyScore + 10);
          break;
        case 'championship':
          state.championships += 1;
          state.legacyScore = Math.min(100, state.legacyScore + 15);
          break;
      }
    },
    
    checkHallOfFameEligibility: (state) => {
      // Player must be retired for 5+ years and have legacy score > 60
      const yearsRetired = state.currentYear - (state.seasonHistory[state.seasonHistory.length - 1]?.year ?? 0);
      state.hallOfFameEligible = yearsRetired >= 5 && state.legacyScore >= 60;
    },
    
    inductIntoHallOfFame: (state) => {
      if (state.hallOfFameEligible) {
        state.hallOfFameInducted = true;
      }
    },
  },
});

export const {
  advanceCareerYear,
  addSeasonStats,
  unlockAchievement,
  addMajorEvent,
  awardHonor,
  checkHallOfFameEligibility,
  inductIntoHallOfFame,
} = careerSlice.actions;

// Selectors
export const selectCareer = (state: RootState) => state.career;
export const selectSeasonHistory = (state: RootState) => state.career.seasonHistory;
export const selectAchievements = (state: RootState) => state.career.achievements;
export const selectLegacyScore = (state: RootState) => state.career.legacyScore;

export default careerSlice.reducer;

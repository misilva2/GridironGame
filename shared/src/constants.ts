/**
 * Game Constants
 * 
 * Centralized configuration values used throughout the application.
 */

export const GAME_CONSTANTS = {
  // Attribute Limits
  MIN_ATTRIBUTE: 0,
  MAX_ATTRIBUTE: 100,
  
  // Rating Thresholds
  ELITE_RATING: 85,
  STARTER_RATING: 70,
  BACKUP_RATING: 60,
  
  // Draft
  DRAFT_ROUNDS: 7,
  DRAFT_PICKS_PER_ROUND: 32,
  
  // Season
  NFL_REGULAR_SEASON_GAMES: 17,
  NFL_PLAYOFF_TEAMS: 14,
  COLLEGE_REGULAR_SEASON_GAMES: 12,
  HIGH_SCHOOL_GAMES: 10,
  
  // Career
  HIGH_SCHOOL_START_AGE: 14,
  COLLEGE_START_AGE: 18,
  NFL_DRAFT_AGE: 21,
  TYPICAL_RETIREMENT_AGE: 35,
  
  // Financial (in USD)
  NFL_MINIMUM_SALARY: 750_000,
  NFL_AVERAGE_SALARY: 2_500_000,
  COLLEGE_SCHOLARSHIP_VALUE: 0, // NIL deals separate
  
  // Development
  SUPERSTAR_PROGRESSION_RATE: 1.5,
  STAR_PROGRESSION_RATE: 1.2,
  NORMAL_PROGRESSION_RATE: 1.0,
  PROJECT_PROGRESSION_RATE: 0.8,
  
  // Regression (after peak)
  SLOW_REGRESSION_RATE: 0.95,
  MEDIUM_REGRESSION_RATE: 0.90,
  FAST_REGRESSION_RATE: 0.85,
  
  // Combine Benchmarks (for reference)
  COMBINE: {
    FORTY_YARD_DASH: {
      ELITE: 4.40,
      GOOD: 4.50,
      AVERAGE: 4.60,
    },
    VERTICAL_JUMP: {
      ELITE: 40,
      GOOD: 35,
      AVERAGE: 30,
    },
    BENCH_PRESS: {
      ELITE: 30,
      GOOD: 25,
      AVERAGE: 20,
    },
  },
  
  // Legacy & Hall of Fame
  HOF_THRESHOLD: 80, // Legacy score needed for consideration
  HOF_YEARS_RETIRED: 5, // Must be retired this long
  
  // Achievements
  ACHIEVEMENT_POINTS: {
    COMMON: 1,
    RARE: 3,
    EPIC: 7,
    LEGENDARY: 15,
  },
};

export const POSITION_WEIGHTS = {
  QB: {
    throwPower: 0.15,
    throwAccuracy: 0.20,
    awareness: 0.15,
    intelligence: 0.10,
    composure: 0.10,
    speed: 0.05,
    strength: 0.05,
  },
  RB: {
    speed: 0.20,
    agility: 0.15,
    carrying: 0.15,
    strength: 0.10,
    awareness: 0.10,
    catching: 0.10,
  },
  // ... more positions (simplified for example)
};

/**
 * Shared Enumerations
 */

export enum Position {
  // Offense
  QB = 'quarterback',
  RB = 'running_back',
  FB = 'fullback',
  WR = 'wide_receiver',
  TE = 'tight_end',
  LT = 'left_tackle',
  LG = 'left_guard',
  C = 'center',
  RG = 'right_guard',
  RT = 'right_tackle',
  
  // Defense
  DE = 'defensive_end',
  DT = 'defensive_tackle',
  NT = 'nose_tackle',
  OLB = 'outside_linebacker',
  ILB = 'inside_linebacker',
  MLB = 'middle_linebacker',
  CB = 'cornerback',
  FS = 'free_safety',
  SS = 'strong_safety',
  
  // Special Teams
  K = 'kicker',
  P = 'punter',
  LS = 'long_snapper',
}

export enum League {
  HIGH_SCHOOL = 'high_school',
  COLLEGE = 'college',
  NFL = 'nfl',
}

export enum GameDifficulty {
  ROOKIE = 'rookie',
  PRO = 'pro',
  ALL_PRO = 'all-pro',
  HALL_OF_FAME = 'hall-of-fame',
}

export enum SimulationSpeed {
  SLOW = 'slow',
  NORMAL = 'normal',
  FAST = 'fast',
}

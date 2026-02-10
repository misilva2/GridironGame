import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../index';

/**
 * Game State Slice
 * 
 * UI state, user preferences, and meta-game systems.
 * Everything that makes the game feel polished and responsive.
 */

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  volume: number;
  autoSave: boolean;
  simulationSpeed: 'slow' | 'normal' | 'fast';
  difficulty: 'rookie' | 'pro' | 'all-pro' | 'hall-of-fame';
}

export interface GameState {
  // UI state
  currentScreen: string;
  loading: boolean;
  activeModal: string | null;
  
  // Game settings
  settings: GameSettings;
  
  // Save data
  saveSlots: {
    id: number;
    playerName: string;
    position: string;
    team: string;
    yearInCareer: number;
    lastPlayed: string;
    overallRating: number;
  }[];
  
  currentSaveId: number | null;
  
  // Meta
  tutorialCompleted: boolean;
  firstTimePlaying: boolean;
  gameVersion: string;
}

const initialState: GameState = {
  currentScreen: 'main-menu',
  loading: false,
  activeModal: null,
  
  settings: {
    soundEnabled: true,
    musicEnabled: true,
    volume: 70,
    autoSave: true,
    simulationSpeed: 'normal',
    difficulty: 'pro',
  },
  
  saveSlots: [],
  currentSaveId: null,
  
  tutorialCompleted: false,
  firstTimePlaying: true,
  gameVersion: '0.1.0',
};

export const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    setScreen: (state, action: PayloadAction<string>) => {
      state.currentScreen = action.payload;
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    
    openModal: (state, action: PayloadAction<string>) => {
      state.activeModal = action.payload;
    },
    
    closeModal: (state) => {
      state.activeModal = null;
    },
    
    updateSettings: (state, action: PayloadAction<Partial<GameSettings>>) => {
      state.settings = { ...state.settings, ...action.payload };
    },
    
    createSave: (state, action: PayloadAction<Omit<GameState['saveSlots'][0], 'id'>>) => {
      const newId = state.saveSlots.length > 0 
        ? Math.max(...state.saveSlots.map(s => s.id)) + 1 
        : 1;
      
      state.saveSlots.push({
        ...action.payload,
        id: newId,
      });
      
      state.currentSaveId = newId;
    },
    
    loadSave: (state, action: PayloadAction<number>) => {
      state.currentSaveId = action.payload;
    },
    
    deleteSave: (state, action: PayloadAction<number>) => {
      state.saveSlots = state.saveSlots.filter(s => s.id !== action.payload);
      if (state.currentSaveId === action.payload) {
        state.currentSaveId = null;
      }
    },
    
    completeTutorial: (state) => {
      state.tutorialCompleted = true;
      state.firstTimePlaying = false;
    },
  },
});

export const {
  setScreen,
  setLoading,
  openModal,
  closeModal,
  updateSettings,
  createSave,
  loadSave,
  deleteSave,
  completeTutorial,
} = gameSlice.actions;

// Selectors
export const selectCurrentScreen = (state: RootState) => state.game.currentScreen;
export const selectLoading = (state: RootState) => state.game.loading;
export const selectActiveModal = (state: RootState) => state.game.activeModal;
export const selectSettings = (state: RootState) => state.game.settings;
export const selectSaveSlots = (state: RootState) => state.game.saveSlots;

export default gameSlice.reducer;

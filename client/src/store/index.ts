import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import playerReducer from './slices/playerSlice';
import careerReducer from './slices/careerSlice';
import gameReducer from './slices/gameSlice';

/**
 * Redux Store Configuration
 * 
 * State management architecture:
 * - Player: Current player stats, attributes, relationships
 * - Career: Historical data, achievements, milestones
 * - Game: UI state, settings, active screens
 * 
 * Like a good playbook, our state is organized and predictable.
 */

export const store = configureStore({
  reducer: {
    player: playerReducer,
    career: careerReducer,
    game: gameReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types for date objects
        ignoredActions: ['player/updateLastPlayed'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

// Typed hooks for better TypeScript support
export const useAppDispatch: () => AppDispatch = useDispatch;
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

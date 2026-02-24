import type { Middleware } from '@reduxjs/toolkit';

export const localStorageMiddleware: Middleware = (store) => (next) => (action) => {
  const result = next(action);
  const state = store.getState();

  try {
    const serialized = JSON.stringify(state);
    localStorage.setItem('redux_state', serialized);
  } catch (e) {
    console.error('Failed to save state to localStorage', e);
  }

  return result;
};

import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { localStorageMiddleware } from '../shared/middleware/localStorageMiddleware';
import { AuthReducer } from '../features/auth/AuthSlice';
import { usersReducer } from '../features/users/UsersSlice';
import { postsReducer } from '../features/posts/PostsSlice';

const rootReducer = combineReducers({
  auth: AuthReducer,
  users: usersReducer,
  posts: postsReducer,
});

const loadState = () => {
  try {
    const serialized = localStorage.getItem('redux_state');
    if (serialized === null) return undefined;
    return JSON.parse(serialized);
  } catch (e) {
    console.error('Failed to load state:', e);
    return undefined;
  }
};

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: loadState(),
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(localStorageMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

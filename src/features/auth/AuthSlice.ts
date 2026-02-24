import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '../../app/store';
import { v4 as uuidv4 } from 'uuid';
import type { User } from '../../entities/User';
import { addUser } from '../users/UsersSlice';

interface AuthState {
  currentUserId: string | null;
}

const initialState: AuthState = {
  currentUserId: null,
};

export const loginOrCreateUser = createAsyncThunk(
  'auth/loginOrCreate',
  async (name: string, { dispatch, getState }) => {
    const state = getState() as RootState;
    const users = state.users.entities;

    // Поиск пользователя по имени
    const existingUser = Object.values(users).find((u) => u.name.toLowerCase() === name.toLowerCase());

    if (existingUser) {
      // Если есть — входим
      dispatch(login(existingUser.id));
      return existingUser.id;
    } else {
      // Если нет — создаём
      const newUser: User = {
        id: uuidv4(),
        name: name,
        followers: [],
        following: [],
        createdAt: Date.now(),
      };
      dispatch(addUser(newUser));
      dispatch(login(newUser.id));
      return newUser.id;
    }
  }
);

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<string>) => {
      state.currentUserId = action.payload;
    },
    logout: (state) => {
      state.currentUserId = null;
    },
  },
});

export const { login, logout } = authSlice.actions;
export const AuthReducer = authSlice.reducer;

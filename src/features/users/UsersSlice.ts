import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { type User } from '../../entities/User';

interface UsersState {
  ids: string[];
  entities: Record<string, User>;
}

const initialState: UsersState = {
  ids: [],
  entities: {},
};

export const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    addUser: (state, action: PayloadAction<User>) => {
      const user = action.payload;
      state.ids.push(user.id);
      state.entities[user.id] = user;
    },
    updateUser: (state, action: PayloadAction<User>) => {
      const user = action.payload;
      state.entities[user.id] = user;
    },
    toggleFollow: (state, action: PayloadAction<{ followerId: string; targetId: string }>) => {
      const { followerId, targetId } = action.payload;
      const follower = state.entities[followerId];
      const target = state.entities[targetId];

      if (!follower || !target) return;

      const isFollowing = follower.following.includes(targetId);

      if (isFollowing) {
        follower.following = follower.following.filter((id) => id !== targetId);
        target.followers = target.followers.filter((id) => id !== followerId);
      } else {
        follower.following.push(targetId);
        target.followers.push(followerId);
      }
    },
  },
});

export const { addUser, updateUser, toggleFollow } = usersSlice.actions;
export const usersReducer = usersSlice.reducer;

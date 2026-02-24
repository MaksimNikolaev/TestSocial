import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Post } from '../../entities/Post';

interface PostsState {
  ids: string[];
  entities: Record<string, Post>;
}

const initialState: PostsState = {
  ids: [],
  entities: {},
};

export const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    addPost: (state, action: PayloadAction<Post>) => {
      const post = action.payload;
      state.ids.unshift(post.id); // Новые сверху
      state.entities[post.id] = post;
    },
  },
});

export const { addPost } = postsSlice.actions;
export const postsReducer = postsSlice.reducer;

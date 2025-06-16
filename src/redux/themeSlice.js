// src/redux/themeSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  theme: 'light', // default is light mode
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setLight: state => {
      state.theme = 'light';
    },
    setDark: state => {
      state.theme = 'dark';
    },
    toggleTheme: state => {
      state.theme = state.theme === 'light' ? 'dark' : 'light';
    },
  },
});

export const { setLight, setDark, toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;

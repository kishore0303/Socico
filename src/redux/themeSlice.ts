import { createSlice } from "@reduxjs/toolkit";

interface ThemeState {
  mode: "light" | "dark";
  fonts: {
    heading: number;
    subheading: number;
    paragraph: number;
  };
  colors: {
    background: string;
    text: string;
    tabBar: string;
  };
}

const initialState: ThemeState = {
  mode: "light",
  fonts: {
    heading: 24,
    subheading: 18,
    paragraph: 14,
  },
  colors: {
    background: "#ffffff",
    text: "#000000",
    tabBar: "#ffffffff",
  },
};

const themeSlice = createSlice({
  name: "theme",
  initialState,
  reducers: {
    toggleTheme: (state) => {
      if (state.mode === "light") {
        state.mode = "dark";
        state.colors = {
          background: "#000000",
          text: "#ffffff",
          tabBar: "#1e1e1e",
        };
      } else {
        state.mode = "light";
        state.colors = {
          background: "#ffffff",
          text: "#000000",
          tabBar: "#ffffffff",
        };
      }
    },
  },
});

export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;

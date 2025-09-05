
/**
 * Styles Slice - Redux state management for style operations
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ComponentStyles } from '../core/types';

interface StylesState {
  componentStyles: Record<string, ComponentStyles>;
  globalStyles: ComponentStyles;
  activeTheme: string;
  themes: Record<string, any>;
}

const initialState: StylesState = {
  componentStyles: {},
  globalStyles: {},
  activeTheme: 'default',
  themes: {
    default: {
      id: 'default',
      name: 'Default Theme',
      colors: {
        primary: '#007bff',
        secondary: '#6c757d',
        accent: '#28a745',
        background: '#ffffff',
        surface: '#f8f9fa',
        text: '#212529',
        border: '#dee2e6',
      },
    },
  },
};

const stylesSlice = createSlice({
  name: 'styles',
  initialState,
  reducers: {
    setComponentStyles: (state, action: PayloadAction<{ componentId: string; styles: ComponentStyles }>) => {
      const { componentId, styles } = action.payload;
      state.componentStyles[componentId] = {
        ...state.componentStyles[componentId],
        ...styles,
      };
    },
    updateComponentStyle: (state, action: PayloadAction<{ componentId: string; property: string; value: any }>) => {
      const { componentId, property, value } = action.payload;
      if (!state.componentStyles[componentId]) {
        state.componentStyles[componentId] = {};
      }
      state.componentStyles[componentId][property] = value;
    },
    removeComponentStyle: (state, action: PayloadAction<{ componentId: string; property: string }>) => {
      const { componentId, property } = action.payload;
      if (state.componentStyles[componentId]) {
        delete state.componentStyles[componentId][property];
      }
    },
    clearComponentStyles: (state, action: PayloadAction<string>) => {
      delete state.componentStyles[action.payload];
    },
    setGlobalStyles: (state, action: PayloadAction<ComponentStyles>) => {
      state.globalStyles = { ...state.globalStyles, ...action.payload };
    },
    updateGlobalStyle: (state, action: PayloadAction<{ property: string; value: any }>) => {
      const { property, value } = action.payload;
      state.globalStyles[property] = value;
    },
    removeGlobalStyle: (state, action: PayloadAction<string>) => {
      delete state.globalStyles[action.payload];
    },
    clearGlobalStyles: (state) => {
      state.globalStyles = {};
    },
    setActiveTheme: (state, action: PayloadAction<string>) => {
      state.activeTheme = action.payload;
    },
    registerTheme: (state, action: PayloadAction<{ name: string; theme: any }>) => {
      const { name, theme } = action.payload;
      state.themes[name] = theme;
    },
    removeTheme: (state, action: PayloadAction<string>) => {
      delete state.themes[action.payload];
    },
    applyTheme: (state, action: PayloadAction<string>) => {
      const themeName = action.payload;
      const theme = state.themes[themeName];
      if (theme) {
        state.activeTheme = themeName;
        // Apply theme colors to global styles
        if (theme.colors) {
          state.globalStyles = {
            ...state.globalStyles,
            ...Object.entries(theme.colors).reduce((acc, [key, value]) => {
              acc[`--color-${key}`] = value as string;
              return acc;
            }, {} as ComponentStyles),
          };
        }
      }
    },
    resetStyles: (state) => {
      Object.assign(state, initialState);
    },
  },
});

export const {
  setComponentStyles,
  updateComponentStyle,
  removeComponentStyle,
  clearComponentStyles,
  setGlobalStyles,
  updateGlobalStyle,
  removeGlobalStyle,
  clearGlobalStyles,
  setActiveTheme,
  registerTheme,
  removeTheme,
  applyTheme,
  resetStyles,
} = stylesSlice.actions;

export default stylesSlice.reducer;


import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface CSSVariable {
  name: string
  value: string
}

interface StyleRule {
  selector: string
  properties: Record<string, any>
}

interface GlobalStyles {
  variables: Record<string, CSSVariable>
  rules: StyleRule[]
}

interface StylesState {
  currentBreakpoint: string
  breakpoints: Record<string, { width: number; name: string }>
  globalStyles: GlobalStyles
  componentStyles: Record<string, Record<string, any>>
}

const initialState: StylesState = {
  currentBreakpoint: 'desktop',
  breakpoints: {
    desktop: { width: 1200, name: 'Desktop' },
    tablet: { width: 768, name: 'Tablet' },
    mobile: { width: 375, name: 'Mobile' },
  },
  globalStyles: {
    variables: {},
    rules: [],
  },
  componentStyles: {},
}

const stylesSlice = createSlice({
  name: 'styles',
  initialState,
  reducers: {
    setCurrentBreakpoint: (state, action: PayloadAction<string>) => {
      state.currentBreakpoint = action.payload
    },
    addCSSVariable: (state, action: PayloadAction<CSSVariable>) => {
      state.globalStyles.variables[action.payload.name] = action.payload
    },
    updateCSSVariable: (state, action: PayloadAction<{ name: string; value: string }>) => {
      const { name, value } = action.payload
      if (state.globalStyles.variables[name]) {
        state.globalStyles.variables[name].value = value
      }
    },
    removeCSSVariable: (state, action: PayloadAction<string>) => {
      delete state.globalStyles.variables[action.payload]
    },
    addStyleRule: (state, action: PayloadAction<StyleRule>) => {
      state.globalStyles.rules.push(action.payload)
    },
    updateStyleRule: (state, action: PayloadAction<{ index: number; rule: Partial<StyleRule> }>) => {
      const { index, rule } = action.payload
      if (state.globalStyles.rules[index]) {
        state.globalStyles.rules[index] = { ...state.globalStyles.rules[index], ...rule }
      }
    },
    removeStyleRule: (state, action: PayloadAction<number>) => {
      state.globalStyles.rules.splice(action.payload, 1)
    },
    setComponentStyle: (state, action: PayloadAction<{ componentId: string; styles: Record<string, any> }>) => {
      const { componentId, styles } = action.payload
      state.componentStyles[componentId] = styles
    },
    updateComponentStyle: (state, action: PayloadAction<{ componentId: string; property: string; value: any }>) => {
      const { componentId, property, value } = action.payload
      if (!state.componentStyles[componentId]) {
        state.componentStyles[componentId] = {}
      }
      state.componentStyles[componentId][property] = value
    },
    clearComponentStyles: (state, action: PayloadAction<string>) => {
      delete state.componentStyles[action.payload]
    },
  },
})

export const {
  setCurrentBreakpoint,
  addCSSVariable,
  updateCSSVariable,
  removeCSSVariable,
  addStyleRule,
  updateStyleRule,
  removeStyleRule,
  setComponentStyle,
  updateComponentStyle,
  clearComponentStyles,
} = stylesSlice.actions

export default stylesSlice.reducer

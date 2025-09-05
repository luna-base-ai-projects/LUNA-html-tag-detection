
import { useAppSelector, useAppDispatch } from '../store/hooks'
import { 
  setGlobalStyles, 
  updateGlobalCSS, 
  addGlobalVariable, 
  removeGlobalVariable, 
  addStyleRule, 
  updateStyleRule, 
  removeStyleRule, 
  setComponentStyle, 
  removeComponentStyle, 
  setCurrentBreakpoint, 
  updateTheme, 
  resetStyles 
} from '../store/slices/stylesSlice'
import type { StylesState, StyleRule, GlobalStyles } from '../store/slices/stylesSlice'

export const useStyles = () => {
  const dispatch = useAppDispatch()
  const styles = useAppSelector((state) => state.styles)

  const actions = {
    setGlobalStyles: (globalStyles: Partial<GlobalStyles>) => dispatch(setGlobalStyles(globalStyles)),
    updateGlobalCSS: (css: string) => dispatch(updateGlobalCSS(css)),
    addGlobalVariable: (key: string, value: string) => dispatch(addGlobalVariable({ key, value })),
    removeGlobalVariable: (key: string) => dispatch(removeGlobalVariable(key)),
    addStyleRule: (rule: StyleRule) => dispatch(addStyleRule(rule)),
    updateStyleRule: (index: number, rule: Partial<StyleRule>) => 
      dispatch(updateStyleRule({ index, rule })),
    removeStyleRule: (index: number) => dispatch(removeStyleRule(index)),
    setComponentStyle: (componentId: string, breakpoint: string, property: string, value: string) => 
      dispatch(setComponentStyle({ componentId, breakpoint, property, value })),
    removeComponentStyle: (componentId: string, breakpoint: string, property: string) => 
      dispatch(removeComponentStyle({ componentId, breakpoint, property })),
    setCurrentBreakpoint: (breakpoint: string) => dispatch(setCurrentBreakpoint(breakpoint)),
    updateTheme: (theme: Partial<StylesState['theme']>) => dispatch(updateTheme(theme)),
    resetStyles: () => dispatch(resetStyles()),
  }

  const selectors = {
    getComponentStyles: (componentId: string, breakpoint?: string) => {
      const componentStyles = styles.componentStyles[componentId]
      if (!componentStyles) return {}
      return breakpoint ? componentStyles[breakpoint] || {} : componentStyles
    },
    getBreakpointStyles: (breakpoint: string) => {
      return Object.entries(styles.componentStyles).reduce((acc, [componentId, breakpoints]) => {
        if (breakpoints[breakpoint]) {
          acc[componentId] = breakpoints[breakpoint]
        }
        return acc
      }, {} as Record<string, Record<string, string>>)
    },
    getCSSForBreakpoint: (breakpoint: string) => {
      let css = styles.globalStyles.css
      
      // Add CSS variables
      Object.entries(styles.globalStyles.variables).forEach(([key, value]) => {
        css += `:root { --${key}: ${value}; }\n`
      })
      
      // Add style rules
      styles.globalStyles.rules.forEach(rule => {
        css += `${rule.selector} { ${Object.entries(rule.properties)
          .map(([prop, value]) => `${prop}: ${value};`).join(' ')} }\n`
      })
      
      // Add component styles for this breakpoint
      Object.entries(styles.componentStyles).forEach(([componentId, breakpoints]) => {
        if (breakpoints[breakpoint]) {
          css += `#${componentId} { ${Object.entries(breakpoints[breakpoint])
            .map(([prop, value]) => `${prop}: ${value};`).join(' ')} }\n`
        }
      })
      
      return css
    },
    getCurrentBreakpoint: () => styles.currentBreakpoint,
    getTheme: () => styles.theme,
  }

  return {
    styles: styles as StylesState,
    actions,
    selectors,
  }
}

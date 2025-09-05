
/**
 * Style Helpers - Helper functions for style manipulation
 */

export const StyleHelpers = {
  /**
   * Convert camelCase to kebab-case
   */
  camelToKebab(str: string): string {
    return str.replace(/([A-Z])/g, '-$1').toLowerCase();
  },

  /**
   * Convert kebab-case to camelCase
   */
  kebabToCamel(str: string): string {
    return str.replace(/-([a-z])/g, (_, letter) => letter.toUpperCase());
  },

  /**
   * Normalize style value
   */
  normalizeValue(property: string, value: any): string {
    if (typeof value === 'string') {
      return value;
    }

    if (typeof value === 'number') {
      const unitProperties = [
        'width', 'height', 'fontSize', 'margin', 'padding',
        'borderWidth', 'borderRadius', 'top', 'left', 'right', 'bottom',
        'letterSpacing', 'wordSpacing', 'lineHeight', 'outlineWidth'
      ];

      if (unitProperties.includes(property)) {
        return `${value}px`;
      }
    }

    return String(value);
  },

  /**
   * Parse CSS value
   */
  parseCSSValue(value: string): { number: number; unit: string } {
    const match = value.match(/^(-?\d*\.?\d+)(\w+)$/);
    if (match) {
      return {
        number: parseFloat(match[1]),
        unit: match[2],
      };
    }
    return {
      number: parseFloat(value) || 0,
      unit: '',
    };
  },

  /**
   * Convert RGB to HEX
   */
  rgbToHex(r: number, g: number, b: number): string {
    return '#' + [r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    }).join('');
  },

  /**
   * Convert HEX to RGB
   */
  hexToRgb(hex: string): { r: number; g: number; b: number } | null {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16),
    } : null;
  },

  /**
   * Validate CSS color
   */
  isValidColor(color: string): boolean {
    const colorRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$|^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$|^rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*[\d.]+\s*\)$/;
    return colorRegex.test(color);
  },

  /**
   * Generate CSS rule
   */
  generateCSSRule(selector: string, styles: Record<string, any>): string {
    let css = `${selector} {\\n`;
    
    for (const [property, value] of Object.entries(styles)) {
      const cssProperty = this.camelToKebab(property);
      const normalizedValue = this.normalizeValue(property, value);
      css += `  ${cssProperty}: ${normalizedValue};\\n`;
    }
    
    css += '}\\n';
    return css;
  },

  /**
   * Merge styles
   */
  mergeStyles(...styles: Record<string, any>[]): Record<string, any> {
    return Object.assign({}, ...styles);
  },

  /**
   * Get computed style for element
   */
  getComputedStyle(element: HTMLElement, property: string): string {
    return window.getComputedStyle(element).getPropertyValue(property);
  },

  /**
   * Set CSS variable
   */
  setCSSVariable(element: HTMLElement, name: string, value: string): void {
    element.style.setProperty(`--${name}`, value);
  },

  /**
   * Get CSS variable
   */
  getCSSVariable(element: HTMLElement, name: string): string {
    return element.style.getPropertyValue(`--${name}`) || '';
  },

  /**
   * Apply vendor prefixes
   */
  addVendorPrefixes(property: string, value: string): Array<[string, string]> {
    const propertiesThatNeedPrefixes = [
      'transform', 'transition', 'animation', 'user-select',
      'box-shadow', 'border-radius', 'background-size',
      'background-origin', 'background-clip', 'backdrop-filter'
    ];

    const needsPrefix = propertiesThatNeedPrefixes.some(prop => 
      property.includes(prop)
    );

    if (!needsPrefix) {
      return [[property, value]];
    }

    const prefixes = ['-webkit-', '-moz-', '-ms-', '-o-'];
    const prefixedProperties: Array<[string, string]> = [];
    
    prefixes.forEach(prefix => {
      prefixedProperties.push([`${prefix}${property}`, value]);
    });
    
    prefixedProperties.push([property, value]);
    return prefixedProperties;
  },

  /**
   * Calculate text width
   */
  calculateTextWidth(text: string, font: string): number {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) return 0;
    
    context.font = font;
    return context.measureText(text).width;
  },

  /**
   * Get optimal font size
   */
  getOptimalFontSize(text: string, maxWidth: number, fontFamily: string, minSize: number = 8, maxSize: number = 72): number {
    let low = minSize;
    let high = maxSize;
    let bestSize = minSize;
    
    while (low <= high) {
      const mid = Math.floor((low + high) / 2);
      const width = this.calculateTextWidth(text, `${mid}px ${fontFamily}`);
      
      if (width <= maxWidth) {
        bestSize = mid;
        low = mid + 1;
      } else {
        high = mid - 1;
      }
    }
    
    return bestSize;
  },

  /**
   * Generate gradient CSS
   */
  generateGradient(type: 'linear' | 'radial', colors: string[], direction: string = 'to right'): string {
    const colorStops = colors.map((color, index) => {
      const position = (index / (colors.length - 1)) * 100;
      return `${color} ${position}%`;
    }).join(', ');

    if (type === 'linear') {
      return `linear-gradient(${direction}, ${colorStops})`;
    } else {
      return `radial-gradient(circle, ${colorStops})`;
    }
  },

  /**
   * Generate box shadow CSS
   */
  generateBoxShadow(shadows: Array<{
    x: number;
    y: number;
    blur: number;
    spread: number;
    color: string;
    inset?: boolean;
  }>): string {
    return shadows.map(shadow => {
      const { x, y, blur, spread, color, inset = false } = shadow;
      return `${inset ? 'inset ' : ''}${x}px ${y}px ${blur}px ${spread}px ${color}`;
    }).join(', ');
  },

  /**
   * Generate transition CSS
   */
  generateTransition(properties: Array<{
    property: string;
    duration: number;
    easing?: string;
    delay?: number;
  }>): string {
    return properties.map(prop => {
      const { property, duration, easing = 'ease', delay = 0 } = prop;
      return `${property} ${duration}ms ${easing} ${delay}ms`;
    }).join(', ');
  },

  /**
   * Generate animation CSS
   */
  generateAnimation(name: string, duration: number, options: {
    easing?: string;
    delay?: number;
    iterationCount?: number | 'infinite';
    direction?: 'normal' | 'reverse' | 'alternate' | 'alternate-reverse';
    fillMode?: 'none' | 'forwards' | 'backwards' | 'both';
    playState?: 'running' | 'paused';
  } = {}): string {
    const {
      easing = 'ease',
      delay = 0,
      iterationCount = 1,
      direction = 'normal',
      fillMode = 'none',
      playState = 'running'
    } = options;

    return `${name} ${duration}ms ${easing} ${delay}ms ${iterationCount} ${direction} ${fillMode} ${playState}`;
  },

  /**
   * Generate transform CSS
   */
  generateTransform(transforms: Array<{
    type: 'translate' | 'scale' | 'rotate' | 'skew';
    x?: number;
    y?: number;
    z?: number;
    angle?: number;
    value?: number;
  }>): string {
    return transforms.map(transform => {
      switch (transform.type) {
        case 'translate':
          return `translate(${transform.x || 0}px, ${transform.y || 0}px)`;
        case 'scale':
          return `scale(${transform.value || 1})`;
        case 'rotate':
          return `rotate(${transform.angle || 0}deg)`;
        case 'skew':
          return `skew(${transform.x || 0}deg, ${transform.y || 0}deg)`;
        default:
          return '';
      }
    }).join(' ');
  },

  /**
   * Generate filter CSS
   */
  generateFilter(filters: Array<{
    type: 'blur' | 'brightness' | 'contrast' | 'grayscale' | 'hue-rotate' | 'invert' | 'opacity' | 'saturate' | 'sepia' | 'drop-shadow';
    value: number | string;
  }>): string {
    return filters.map(filter => {
      switch (filter.type) {
        case 'blur':
          return `blur(${filter.value}px)`;
        case 'drop-shadow':
          return `drop-shadow(${filter.value})`;
        default:
          return `${filter.type}(${filter.value})`;
      }
    }).join(' ');
  },

  /**
   * Validate CSS property
   */
  isValidCSSProperty(property: string): boolean {
    const testElement = document.createElement('div');
    return property in testElement.style;
  },

  /**
   * Get CSS property default value
   */
  getCSSPropertyDefaultValue(property: string): string {
    const testElement = document.createElement('div');
    document.body.appendChild(testElement);
    const defaultValue = window.getComputedStyle(testElement).getPropertyValue(property);
    document.body.removeChild(testElement);
    return defaultValue;
  },

  /**
   * Normalize CSS property name
   */
  normalizeCSSProperty(property: string): string {
    // Convert to camelCase if it's in kebab-case
    if (property.includes('-')) {
      return this.kebabToCamel(property);
    }
    return property;
  },

  /**
   * Format CSS value for specific property
   */
  formatCSSValue(property: string, value: any): string {
    const normalizedProperty = this.normalizeCSSProperty(property);
    
    // Special handling for specific properties
    switch (normalizedProperty) {
      case 'opacity':
        return Math.max(0, Math.min(1, Number(value))).toString();
      case 'zIndex':
        return Math.round(Number(value)).toString();
      case 'fontWeight':
        if (typeof value === 'string') {
          return value;
        }
        return Math.round(Number(value)).toString();
      default:
        return this.normalizeValue(normalizedProperty, value);
    }
  },
};

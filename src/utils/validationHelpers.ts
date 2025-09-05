
/**
 * Validation Helpers - Helper functions for data validation
 */

export const ValidationHelpers = {
  /**
   * Validate email address
   */
  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Validate URL
   */
  isValidURL(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Validate color (hex, rgb, rgba, color name)
   */
  isValidColor(color: string): boolean {
    const colorRegex = /^(#([0-9A-Fa-f]{3}){1,2}|(rgb|hsl)a?\((\s*\d+\s*,\s*){2}\s*\d+\s*(,\s*[\d.]+\s*)?\)|[a-zA-Z]+)$/;
    return colorRegex.test(color);
  },

  /**
   * Validate number within range
   */
  isNumberInRange(value: number, min: number, max: number): boolean {
    return value >= min && value <= max;
  },

  /**
   * Validate positive number
   */
  isPositiveNumber(value: number): boolean {
    return value > 0;
  },

  /**
   * Validate non-negative number
   */
  isNonNegativeNumber(value: number): boolean {
    return value >= 0;
  },

  /**
   * Validate integer
   */
  isInteger(value: number): boolean {
    return Number.isInteger(value);
  },

  /**
   * Validate string length
   */
  isValidStringLength(value: string, minLength: number, maxLength: number): boolean {
    return value.length >= minLength && value.length <= maxLength;
  },

  /**
   * Validate required field
   */
  isRequired(value: any): boolean {
    if (value === null || value === undefined) {
      return false;
    }
    if (typeof value === 'string') {
      return value.trim().length > 0;
    }
    if (Array.isArray(value)) {
      return value.length > 0;
    }
    if (typeof value === 'object') {
      return Object.keys(value).length > 0;
    }
    return true;
  },

  /**
   * Validate array contains only valid items
   */
  isValidArray<T>(array: T[], validator: (item: T) => boolean): boolean {
    return Array.isArray(array) && array.every(validator);
  },

  /**
   * Validate object has required properties
   */
  hasRequiredProperties(obj: any, requiredProperties: string[]): boolean {
    if (typeof obj !== 'object' || obj === null) {
      return false;
    }
    return requiredProperties.every(prop => prop in obj);
  },

  /**
   * Validate CSS property value
   */
  isValidCSSValue(property: string, value: any): boolean {
    const testElement = document.createElement('div');
    try {
      testElement.style.setProperty(property, value);
      return testElement.style.getPropertyValue(property) !== '';
    } catch {
      return false;
    }
  },

  /**
   * Validate file type
   */
  isValidFileType(file: File, allowedTypes: string[]): boolean {
    return allowedTypes.includes(file.type);
  },

  /**
   * Validate file size
   */
  isValidFileSize(file: File, maxSizeInBytes: number): boolean {
    return file.size <= maxSizeInBytes;
  },

  /**
   * Validate image dimensions
   */
  async isValidImageDimensions(file: File, minWidth: number, minHeight: number): Promise<boolean> {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        resolve(img.width >= minWidth && img.height >= minHeight);
      };
      img.onerror = () => resolve(false);
      img.src = URL.createObjectURL(file);
    });
  },

  /**
   * Validate phone number (basic validation)
   */
  isValidPhoneNumber(phone: string): boolean {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
  },

  /**
   * Validate password strength
   */
  isStrongPassword(password: string): {
    isStrong: boolean;
    score: number;
    feedback: string[];
  } {
    const feedback: string[] = [];
    let score = 0;

    if (password.length < 8) {
      feedback.push('Password should be at least 8 characters long');
    } else {
      score += 1;
    }

    if (!/[a-z]/.test(password)) {
      feedback.push('Password should contain at least one lowercase letter');
    } else {
      score += 1;
    }

    if (!/[A-Z]/.test(password)) {
      feedback.push('Password should contain at least one uppercase letter');
    } else {
      score += 1;
    }

    if (!/\d/.test(password)) {
      feedback.push('Password should contain at least one number');
    } else {
      score += 1;
    }

    if (!/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
      feedback.push('Password should contain at least one special character');
    } else {
      score += 1;
    }

    return {
      isStrong: score >= 4,
      score,
      feedback,
    };
  },

  /**
   * Validate username
   */
  isValidUsername(username: string): boolean {
    const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
    return usernameRegex.test(username);
  },

  /**
   * Validate date string
   */
  isValidDateString(dateString: string): boolean {
    return !isNaN(Date.parse(dateString));
  },

  /**
   * Validate date is in the future
   */
  isDateInFuture(date: Date): boolean {
    return date.getTime() > Date.now();
  },

  /**
   * Validate date is in the past
   */
  isDateInPast(date: Date): boolean {
    return date.getTime() < Date.now();
  },

  /**
   * Validate JSON string
   */
  isValidJSON(jsonString: string): boolean {
    try {
      JSON.parse(jsonString);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Validate unique array
   */
  isUniqueArray<T>(array: T[]): boolean {
    return new Set(array).size === array.length;
  },

  /**
   * Validate sorted array
   */
  isSortedArray<T>(array: T[], comparator: (a: T, b: T) => number): boolean {
    for (let i = 0; i < array.length - 1; i++) {
      if (comparator(array[i], array[i + 1]) > 0) {
        return false;
      }
    }
    return true;
  },

  /**
   * Validate semantic version
   */
  isValidSemVer(version: string): boolean {
    const semVerRegex = /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*)(?:\.(?:0|[1-9]\d*|\d*[a-zA-Z-][0-9a-zA-Z-]*))*))?(?:\+([0-9a-zA-Z-]+(?:\.[0-9a-zA-Z-]+)*))?$/;
    return semVerRegex.test(version);
  },

  /**
   * Validate port number
   */
  isValidPort(port: number): boolean {
    return port >= 1 && port <= 65535 && Number.isInteger(port);
  },

  /**
   * Validate IP address (IPv4)
   */
  isValidIPv4(ip: string): boolean {
    const ipv4Regex = /^(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$/;
    return ipv4Regex.test(ip);
  },

  /**
   * Validate IP address (IPv6)
   */
  isValidIPv6(ip: string): boolean {
    const ipv6Regex = /^(?:[A-F0-9]{1,4}:){7}[A-F0-9]{1,4}$/i;
    return ipv6Regex.test(ip);
  },

  /**
   * Validate credit card number (Luhn algorithm)
   */
  isValidCreditCard(cardNumber: string): boolean {
    const cleaned = cardNumber.replace(/[\s-]/g, '');
    if (!/^\d+$/.test(cleaned)) {
      return false;
    }

    let sum = 0;
    let isEven = false;

    for (let i = cleaned.length - 1; i >= 0; i--) {
      let digit = parseInt(cleaned[i]);

      if (isEven) {
        digit *= 2;
        if (digit > 9) {
          digit -= 9;
        }
      }

      sum += digit;
      isEven = !isEven;
    }

    return sum % 10 === 0;
  },

  /**
   * Validate hex color
   */
  isValidHexColor(color: string): boolean {
    const hexRegex = /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/;
    return hexRegex.test(color);
  },

  /**
   * Validate RGB color
   */
  isValidRGBColor(color: string): boolean {
    const rgbRegex = /^rgb\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*\)$/;
    if (!rgbRegex.test(color)) {
      return false;
    }

    const matches = color.match(/\d+/g);
    if (!matches || matches.length !== 3) {
      return false;
    }

    return matches.every(value => {
      const num = parseInt(value);
      return num >= 0 && num <= 255;
    });
  },

  /**
   * Validate RGBA color
   */
  isValidRGBAColor(color: string): boolean {
    const rgbaRegex = /^rgba\(\s*\d+\s*,\s*\d+\s*,\s*\d+\s*,\s*[\d.]+\s*\)$/;
    if (!rgbaRegex.test(color)) {
      return false;
    }

    const matches = color.match(/[\d.]+/g);
    if (!matches || matches.length !== 4) {
      return false;
    }

    const [r, g, b, a] = matches.map(Number);
    return r >= 0 && r <= 255 && g >= 0 && g <= 255 && b >= 0 && b <= 255 && a >= 0 && a <= 1;
  },

  /**
   * Validate HSL color
   */
  isValidHSLColor(color: string): boolean {
    const hslRegex = /^hsl\(\s*\d+\s*,\s*\d+%\s*,\s*\d+%\s*\)$/;
    if (!hslRegex.test(color)) {
      return false;
    }

    const matches = color.match(/\d+/g);
    if (!matches || matches.length !== 3) {
      return false;
    }

    const [h, s, l] = matches.map(Number);
    return h >= 0 && h <= 360 && s >= 0 && s <= 100 && l >= 0 && l <= 100;
  },

  /**
   * Validate CSS unit
   */
  isValidCSSUnit(value: string): boolean {
    const unitRegex = /^-?\d+\.?\d*(px|em|rem|%|vw|vh|vmin|vmax|cm|mm|in|pt|pc|deg|rad|turn|s|ms|Hz|kHz)$/;
    return unitRegex.test(value);
  },

  /**
   * Validate CSS selector
   */
  isValidCSSSelector(selector: string): boolean {
    try {
      document.querySelector(selector);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Validate function parameter count
   */
  isValidFunctionParameterCount(func: Function, expectedCount: number): boolean {
    return func.length === expectedCount;
  },

  /**
   * Validate object is plain object
   */
  isPlainObject(obj: any): boolean {
    return obj !== null && typeof obj === 'object' && obj.constructor === Object;
  },

  /**
   * Validate object is empty
   */
  isEmptyObject(obj: any): boolean {
    return this.isPlainObject(obj) && Object.keys(obj).length === 0;
  },

  /**
   * Validate value is promise
   */
  isPromise(value: any): boolean {
    return value instanceof Promise;
  },

  /**
   * Validate value is async function
   */
  isAsyncFunction(value: any): boolean {
    return value instanceof Function && value.constructor.name === 'AsyncFunction';
  },
};

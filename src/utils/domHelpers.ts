
/**
 * DOM Helpers - Helper functions for DOM manipulation
 */

export const DOMHelpers = {
  /**
   * Create an element with specified attributes and styles
   */
  createElement<K extends keyof HTMLElementTagNameMap>(
    tagName: K,
    attributes: Record<string, string> = {},
    styles: Record<string, string> = {}
  ): HTMLElementTagNameMap[K] {
    const element = document.createElement(tagName);
    
    // Set attributes
    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, value);
    });
    
    // Set styles
    Object.assign(element.style, styles);
    
    return element;
  },

  /**
   * Find element by selector with error handling
   */
  findElement(selector: string, root: HTMLElement | Document = document): HTMLElement | null {
    try {
      return root.querySelector(selector);
    } catch (error) {
      console.error(`Error finding element with selector "${selector}":`, error);
      return null;
    }
  },

  /**
   * Find all elements by selector with error handling
   */
  findAllElements(selector: string, root: HTMLElement | Document = document): HTMLElement[] {
    try {
      return Array.from(root.querySelectorAll(selector));
    } catch (error) {
      console.error(`Error finding elements with selector "${selector}":`, error);
      return [];
    }
  },

  /**
   * Add event listener with error handling
   */
  addEventListener<K extends keyof HTMLElementEventMap>(
    element: HTMLElement,
    event: K,
    handler: (event: HTMLElementEventMap[K]) => void,
    options?: AddEventListenerOptions
  ): () => void {
    element.addEventListener(event, handler, options);
    
    return () => {
      element.removeEventListener(event, handler, options);
    };
  },

  /**
   * Check if element is visible in viewport
   */
  isElementInViewport(element: HTMLElement): boolean {
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  },

  /**
   * Get element position relative to viewport
   */
  getElementPosition(element: HTMLElement): { x: number; y: number } {
    const rect = element.getBoundingClientRect();
    return {
      x: rect.left + window.scrollX,
      y: rect.top + window.scrollY,
    };
  },

  /**
   * Get element size
   */
  getElementSize(element: HTMLElement): { width: number; height: number } {
    const rect = element.getBoundingClientRect();
    return {
      width: rect.width,
      height: rect.height,
    };
  },

  /**
   * Set element position
   */
  setElementPosition(element: HTMLElement, x: number, y: number): void {
    element.style.position = 'absolute';
    element.style.left = `${x}px`;
    element.style.top = `${y}px`;
  },

  /**
   * Set element size
   */
  setElementSize(element: HTMLElement, width: number, height: number): void {
    element.style.width = `${width}px`;
    element.style.height = `${height}px`;
  },

  /**
   * Check if point is inside element
   */
  isPointInElement(element: HTMLElement, x: number, y: number): boolean {
    const rect = element.getBoundingClientRect();
    return (
      x >= rect.left &&
      x <= rect.right &&
      y >= rect.top &&
      y <= rect.bottom
    );
  },

  /**
   * Get element center point
   */
  getElementCenter(element: HTMLElement): { x: number; y: number } {
    const rect = element.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  },

  /**
   * Scroll element into view
   */
  scrollElementIntoView(element: HTMLElement, behavior: ScrollBehavior = 'smooth'): void {
    element.scrollIntoView({ behavior, block: 'nearest', inline: 'nearest' });
  },

  /**
   * Get computed style
   */
  getComputedStyle(element: HTMLElement, property: string): string {
    return window.getComputedStyle(element).getPropertyValue(property);
  },

  /**
   * Check if element has class
   */
  hasClass(element: HTMLElement, className: string): boolean {
    return element.classList.contains(className);
  },

  /**
   * Add class to element
   */
  addClass(element: HTMLElement, className: string): void {
    element.classList.add(className);
  },

  /**
   * Remove class from element
   */
  removeClass(element: HTMLElement, className: string): void {
    element.classList.remove(className);
  },

  /**
   * Toggle class on element
   */
  toggleClass(element: HTMLElement, className: string): void {
    element.classList.toggle(className);
  },

  /**
   * Set data attribute
   */
  setDataAttribute(element: HTMLElement, key: string, value: string): void {
    element.dataset[key] = value;
  },

  /**
   * Get data attribute
   */
  getDataAttribute(element: HTMLElement, key: string): string | undefined {
    return element.dataset[key];
  },

  /**
   * Remove data attribute
   */
  removeDataAttribute(element: HTMLElement, key: string): void {
    delete element.dataset[key];
  },
};

export interface RevealConfig {
  /** transition-delay in ms (stagger) */
  delay?: number;
  /** fraction of the element that must be visible (default 0.25) */
  viewFactor?: number;
  /** slide distance in px (default 20, from srConfig) */
  distance?: number;
  /** duration in ms (default 500, from srConfig) */
  duration?: number;
}

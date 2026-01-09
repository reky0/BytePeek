import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeDetectorService {
  private prefersDarkQuery: MediaQueryList;
  private isDarkModeSubject: BehaviorSubject<boolean>;
  public isDarkMode$: Observable<boolean>;

  constructor() {
    // Initialize media query
    this.prefersDarkQuery = window.matchMedia('(prefers-color-scheme: dark)');

    // Create BehaviorSubject with initial value
    this.isDarkModeSubject = new BehaviorSubject<boolean>(this.prefersDarkQuery.matches);
    this.isDarkMode$ = this.isDarkModeSubject.asObservable();

    // Listen for theme changes
    this.prefersDarkQuery.addEventListener('change', (e) => {
      this.isDarkModeSubject.next(e.matches);
    });
  }

  /**
   * Get current theme preference
   * @returns true if dark mode is enabled, false otherwise
   */
  isDarkMode(): boolean {
    return this.prefersDarkQuery.matches;
  }

  /**
   * Get current theme name
   * @returns 'dark' or 'light'
   */
  getTheme(): 'dark' | 'light' {
    return this.isDarkMode() ? 'dark' : 'light';
  }
}

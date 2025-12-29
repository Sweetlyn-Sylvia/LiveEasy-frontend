import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class SupervisorThemeService {

  private readonly STORAGE_KEY = 'supervisor-theme';
  private readonly CLASS_NAME = 'supervisor-dark';
  private darkMode = false;

  constructor() {
    const savedTheme = localStorage.getItem(this.STORAGE_KEY);
    if (savedTheme === 'dark') {
      this.enableDark();
    }
  }

  toggleTheme() {
    this.darkMode = !this.darkMode;
    this.darkMode ? this.enableDark() : this.disableDark();
  }

  enableDark() {
    document.body.classList.add(this.CLASS_NAME);
    localStorage.setItem(this.STORAGE_KEY, 'dark');
    this.darkMode = true;
  }

  disableDark() {
    document.body.classList.remove(this.CLASS_NAME);
    localStorage.setItem(this.STORAGE_KEY, 'light');
    this.darkMode = false;
  }

  isDarkMode(): boolean {
    return this.darkMode;
  }

  resetTheme() {
    document.body.classList.remove(this.CLASS_NAME);
    localStorage.removeItem(this.STORAGE_KEY);
    this.darkMode = false;
  }
}

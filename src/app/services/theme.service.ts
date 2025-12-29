import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  private darkMode = false;

  constructor() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
      this.enableDark();
    }
  }

  toggleTheme() {
    this.darkMode = !this.darkMode;
    this.darkMode ? this.enableDark() : this.disableDark();
  }

  enableDark() {
    document.body.classList.add('dark-mode');
    localStorage.setItem('theme', 'dark');
    this.darkMode = true;
  }

  disableDark() {
    document.body.classList.remove('dark-mode');
    localStorage.setItem('theme', 'light');
    this.darkMode = false;
  }

  isDarkMode(): boolean {
    return this.darkMode;
  }
  resetTheme() {
  document.body.classList.remove('dark-mode');
  localStorage.removeItem('theme');
  this.darkMode = false;
}
}

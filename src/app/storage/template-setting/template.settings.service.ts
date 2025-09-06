import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TemplateSettingsService {
  setDarkModeTheme(isDarkMode: boolean) {
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  }
  getDarkModeTheme(): boolean {
    const darkMode = localStorage.getItem('darkMode');
    return darkMode ? JSON.parse(darkMode) : false;
  }
}

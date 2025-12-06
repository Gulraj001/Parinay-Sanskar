import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Appearance } from 'react-native';
import { DarkTheme, LightTheme, BrightTheme, MD3Theme } from '../utills/colors';

type ThemeContextType = {
  theme: MD3Theme;
  toggleTheme: () => void;
  setTheme: (themeName: 'light' | 'dark' | 'bright') => void;
  currentThemeApplied: 'light' | 'dark' | 'bright';
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const useThemeContext = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useThemeContext must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider: React.FC = ({ children }: any) => {
  const [theme, setTheme] = useState<MD3Theme | undefined>(undefined);
  const [currentThemeApplied, setCurrentThemeApplied] = useState<'light' | 'dark' | 'bright'>('light');


  useEffect(() => {
    async function fetchTheme() {
      try {
        const savedTheme = await AsyncStorage.getItem('@selected_theme');
        if (savedTheme) {
          switch (savedTheme) {
            case 'dark':
              setTheme(DarkTheme);
              setCurrentThemeApplied('dark');
              break;
            case 'bright':
              setTheme(BrightTheme);
              setCurrentThemeApplied('bright');
              break;
            default:
              setTheme(LightTheme);
              setCurrentThemeApplied('light');
          }
        } else {          
          const colorScheme = Appearance.getColorScheme();
          const defaultTheme = colorScheme === 'dark' ? DarkTheme : LightTheme;
          setTheme(defaultTheme);
          setCurrentThemeApplied(colorScheme === 'dark' ? 'dark' : 'light');
        }
      } catch (error) {
        console.error('Error retrieving theme from AsyncStorage:', error);
        const colorScheme = Appearance.getColorScheme();
        const defaultTheme = colorScheme === 'dark' ? DarkTheme : LightTheme;
        setTheme(defaultTheme);
        setCurrentThemeApplied(colorScheme === 'dark' ? 'dark' : 'light');
      }
    }

    fetchTheme();
  }, []);

  const toggleTheme = () => {
    setTheme((prevTheme) => {
      let newTheme;
      let newThemeName: 'light' | 'dark' | 'bright';
      if (prevTheme === DarkTheme) {
        newTheme = BrightTheme;
        newThemeName = 'bright';
      } else if (prevTheme === BrightTheme) {
        newTheme = LightTheme;
        newThemeName = 'light';
      } else {
        newTheme = DarkTheme;
        newThemeName = 'dark';
      }
      setCurrentThemeApplied(newThemeName);
      return newTheme;
    });
  };

  const setThemeByName = (themeName: 'light' | 'dark' | 'bright') => {
    let newTheme: MD3Theme;
    switch (themeName) {
      case 'dark':
        newTheme = DarkTheme;
        break;
      case 'bright':
        newTheme = BrightTheme;
        break;
      default:
        newTheme = LightTheme;
    }
    setTheme(newTheme);
    setCurrentThemeApplied(themeName);
  };

  useEffect(() => {
    if (theme) {
      const themeName = theme === DarkTheme ? 'dark' :
        theme === BrightTheme ? 'bright' : 'light';
      AsyncStorage.setItem('@selected_theme', themeName).catch((error) => {
        console.error('Error saving theme to AsyncStorage:', error);
      });
    }
  }, [theme]);

  if (!theme) {
    return null;
  }

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, setTheme: setThemeByName, currentThemeApplied }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const getCurrentThemeApplied = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error(
      'getCurrentThemeApplied must be used within a ThemeProvider'
    );
  }
}

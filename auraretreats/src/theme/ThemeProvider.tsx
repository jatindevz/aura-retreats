import React, { createContext, useContext } from 'react';
import { StatusBar } from 'react-native';
import { Colors } from './colors';

const ThemeContext = createContext({ colors: Colors });

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ThemeContext.Provider value={{ colors: Colors }}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

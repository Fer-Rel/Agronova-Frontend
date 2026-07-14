import React, { createContext, useContext, useState, ReactNode } from 'react';

interface UserPreferencesContextType {
  favorites: string[];
  toggleFavorite: (id: string) => void;
}

const UserPreferencesContext = createContext<UserPreferencesContextType | undefined>(undefined);

export const UserPreferencesProvider = ({ children }: { children: ReactNode }) => {
  const [favorites, setFavorites] = useState<string[]>([]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]
    );
  };

  return (
    <UserPreferencesContext.Provider value={{ favorites, toggleFavorite }}>
      {children}
    </UserPreferencesContext.Provider>
  );
};

export const useUserPreferences = () => {
  const context = useContext(UserPreferencesContext);
  if (!context) throw new Error('useUserPreferences debe usarse dentro de un UserPreferencesProvider');
  return context;
};
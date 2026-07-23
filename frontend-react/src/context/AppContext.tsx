import { createContext, useContext, useState, type ReactNode, type FC } from 'react';

interface AppState {
  theme: 'light' | 'dark';
  user: { name: string } | null;
}

interface AppContextType {
  state: AppState;
  setTheme: (theme: 'light' | 'dark') => void;
  setUser: (user: { name: string } | null) => void;
}

const defaultState: AppState = {
  theme: 'light',
  user: null,
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(defaultState);

  const setTheme = (theme: 'light' | 'dark') => setState((prev) => ({ ...prev, theme }));
  const setUser = (user: { name: string } | null) => setState((prev) => ({ ...prev, user }));

  return (
    <AppContext.Provider value={{ state, setTheme, setUser }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

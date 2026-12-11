import { createContext, useContext, useState } from 'react';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [selectedPackage, setSelectedPackage] = useState(null);

  return (
    <AppContext.Provider value={{ selectedPackage, setSelectedPackage }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
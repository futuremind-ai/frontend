import { createContext, useContext, useMemo, useState } from 'react';

const defaultHistory = [
  'An Inspector Calls',
  'Population Growth',
  'Improve this essay',
  'Light & Sound',
  'Pathogens',
  'Amps vs Volts',
  'Names for AI',
];

const SearchHistoryContext = createContext({
  history: defaultHistory,
  addEntry: () => {},
});

export const SearchHistoryProvider = ({ children }) => {
  const [history, setHistory] = useState(defaultHistory);

  const addEntry = (entry) => {
    setHistory((current) => {
      if (!entry) return current;
      const normalized = entry.trim();
      if (!normalized) return current;
      const deduped = current.filter((item) => item.toLowerCase() !== normalized.toLowerCase());
      return [normalized, ...deduped].slice(0, 12);
    });
  };

  const value = useMemo(() => ({ history, addEntry }), [history]);

  return <SearchHistoryContext.Provider value={value}>{children}</SearchHistoryContext.Provider>;
};

export const useSearchHistory = () => useContext(SearchHistoryContext);

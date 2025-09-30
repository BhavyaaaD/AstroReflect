import React, { createContext, useState, useEffect } from 'react';
import { loadEntries, saveEntries } from '../services/storage';

export const JournalContext = createContext();

export const JournalProvider = ({ children }) => {
  const [entries, setEntries] = useState({});

  useEffect(() => {
    const initialize = async () => {
      try {
        // Load saved journal entries
        const storedEntries = await loadEntries();
        if (storedEntries) {
          setEntries(storedEntries);
        }

      } catch (error) {
        console.error('Journal initialization error:', error);
      }
    };

    initialize();
  }, []);

  // Save or update an entry
  const saveEntry = async (date, text) => {
    try {
      const updatedEntries = { ...entries, [date]: text };
      setEntries(updatedEntries);
      await saveEntries(updatedEntries);
    } catch (error) {
      console.error('Error saving journal entry:', error);
    }
  };

  return (
    <JournalContext.Provider value={{ entries, saveEntry }}>
      {children}
    </JournalContext.Provider>
  );
};

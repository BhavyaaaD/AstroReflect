import AsyncStorage from '@react-native-async-storage/async-storage';

const ENTRIES_KEY = 'journal_entries';

/**
 * Save all journal entries to AsyncStorage
 * @param {Object} entries - Journal entries object
 */
export const saveEntries = async (entries = {}) => {
  try {
    const jsonValue = JSON.stringify(entries);
    await AsyncStorage.setItem(ENTRIES_KEY, jsonValue);
    // console.log("Journal entries saved successfully");
  } catch (error) {
    console.error('[Storage] Failed to save journal entries:', error);
  }
};

/**
 * Load all journal entries from AsyncStorage
 * @returns {Object} - Journal entries object
 */
export const loadEntries = async () => {
  try {
    const jsonValue = await AsyncStorage.getItem(ENTRIES_KEY);
    return jsonValue ? JSON.parse(jsonValue) : {};
  } catch (error) {
    console.error('[Storage] Failed to load journal entries:', error);
    return {};
  }
};

const DEFAULT_API_URL = 'https://aztro.sameerkumar.website';

/**
 * Fetch horoscope for a given sign and day
 * @param {string} sign - Zodiac sign (e.g., "aries")
 * @param {string} day - "today", "yesterday", or "tomorrow"
 * @param {string} apiUrl - Optional custom API URL
 * @returns {Promise<Object>} Horoscope data
 */
export const getHoroscope = async (sign, day = 'today', apiUrl = DEFAULT_API_URL) => {
  try {
    if (!sign) throw new Error('Zodiac sign is required');

    const response = await fetch(`${apiUrl}?sign=${sign}&day=${day}`, { method: 'POST' });

    if (!response.ok) {
      throw new Error(`Network error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`[HoroscopeService] Failed to fetch horoscope for "${sign}" on "${day}":`, error);
    throw error;
  }
};

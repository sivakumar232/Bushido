const fs = require('fs');
const path = require('path');

// --- CACHE VARIABLES ---
// These will store the data in memory after the first load.
let cachedAllQuotes = null;
let cachedAuthors = null;

/**
 * Loads all quotes from the JSON files in the '../quotes' directory 
 * and caches the result for future calls.
 * @returns {Array} An array of all quotes, each with an added 'theme' property.
 */

const loadAllQuotes = () => {
    if (cachedAllQuotes) {
        return cachedAllQuotes;
    }

    const quotesDir = path.join(__dirname, '..', 'quotes');

    if (!fs.existsSync(quotesDir)) {
        console.error(`Error: Quotes directory not found at ${quotesDir}. Returning empty array.`);
        return [];
    }

    const files = fs.readdirSync(quotesDir);
    const allQuotes = [];

    files.forEach(file => {
        if (!file.endsWith('.json')) return;

        try {
            const theme = file.replace('.json', '');
            const parsedObject = JSON.parse(fs.readFileSync(path.join(quotesDir, file), 'utf-8'));

            // 💡 CRITICAL FIX HERE: Get the array which is the value of the first key.
            // Example: parsedObject = { "discipline_quotes": [...] }
            // We get the array by getting the value of the first key.
            const dataArray = Object.values(parsedObject)[0];

            if (Array.isArray(dataArray)) {
                dataArray.forEach(q => allQuotes.push({
                    ...q,
                    theme // Add the theme name (e.g., 'discipline') to the quote object
                }));
            } else {
                console.warn(`File ${file} does not contain an array inside a root object and was skipped.`);
            }
        } catch (e) {
            console.error(`Error loading or parsing quote file ${file}:`, e.message);
        }
    });

    cachedAllQuotes = allQuotes;
    return cachedAllQuotes;
};
/**
 * Loads quotes for a specific theme by reading the corresponding file.
 * NOTE: This still reads from the disk, as it's less frequent and uses a specific file.
 * @param {string} theme - The theme name (which corresponds to the JSON filename).
 * @returns {Array|null} Array of quotes for the theme, or null if not found.
 */
// utils/helpers.js (UPDATED loadQuotesByTheme function)

const loadQuotesByTheme = (theme) => {
    const filePath = path.join(__dirname, '..', 'quotes', `${theme}.json`);

    if (!fs.existsSync(filePath)) return null;

    try {
        const parsedObject = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

        // 💡 CRITICAL FIX HERE: Extract the inner array
        const dataArray = Object.values(parsedObject)[0];

        return Array.isArray(dataArray) ? dataArray : null;

    } catch (e) {
        console.error(`Error reading or parsing theme file ${theme}.json:`, e.message);
        return null;
    }
};

/**
 * Formats a raw quote object into the ZenQuotes-like API response format.
 * @param {object} quoteObj - The raw quote object ({ quote, author, theme, etc. }).
 * @returns {object|null}The formatted quote object.
 */
const formatQuote = (quoteObj) => {
    // Crucial check to prevent 'Cannot read properties of undefined' error
    if (!quoteObj || !quoteObj.quote || !quoteObj.author) {
        console.error("Attempted to format an invalid quote object:", quoteObj);
        return null;
    }

    // 💡 MODIFIED: Only return the quote text (q) and the author (a)
    return {
        title: quoteObj.quote,
        author: quoteObj.author
    };
};

/**
 * Gets a deterministic quote of the day based on the current date.
 * @returns {object|null} The quote of the day object.
 */
const getQuoteOfTheDay = () => {
    const allQuotes = loadAllQuotes(); // Retrieves from cache (fast)

    if (allQuotes.length === 0) return null;

    const today = new Date();
    // Use UTC time components to ensure the QOD is the same for all users globally
    const seed = today.getUTCDate() + today.getUTCMonth() + today.getUTCFullYear();
    const index = seed % allQuotes.length;

    return allQuotes[index];
};

/**
 * Gets a unique list of all authors, cached for performance.
 * @returns {Array} List of unique author objects.
 */
const getAuthors = () => {
    // Check cache first
    if (cachedAuthors) {
        return cachedAuthors;
    }

    const allQuotes = loadAllQuotes(); // Retrieves from cache (fast)
    const authorSet = new Set();
    allQuotes.forEach(q => authorSet.add(q.author));

    // Process and store the author list in cache
    cachedAuthors = Array.from(authorSet).map(a => ({
        a,
        t: a.toLowerCase().replace(/\s+/g, '-'), // slug
        i: "",
        l: `/quotes/author/${a.toLowerCase().replace(/\s+/g, '-')}` // link
    }));

    return cachedAuthors;
};

/**
 * Searches quotes by a query string in a specified field (default: 'quote').
 * @param {string} query - The search string.
 * @param {string} [field='quote'] - The field to search in ('quote' or 'author').
 * @returns {Array} Filtered list of quotes.
 */
const searchQuotes = (query, field = 'quote') => {
    const allQuotes = loadAllQuotes(); // Retrieves from cache (fast)

    const results = allQuotes.filter(q => {
        // Simple case-insensitive inclusion search
        const value = q[field] || ''; // Use empty string if field is missing to prevent crash
        return value.toLowerCase().includes(query.toLowerCase());
    });

    return results;
};

/**
 * Gets a list of all available themes/categories from the quotes directory.
 * @returns {Array} Array of theme objects with name and quote count.
 */
const getAvailableThemes = () => {
    const quotesDir = path.join(__dirname, '..', 'quotes');

    if (!fs.existsSync(quotesDir)) {
        console.error(`Error: Quotes directory not found at ${quotesDir}.`);
        return [];
    }

    const files = fs.readdirSync(quotesDir);
    const themes = [];

    files.forEach(file => {
        if (!file.endsWith('.json')) return;

        try {
            const theme = file.replace('.json', '');
            const quotes = loadQuotesByTheme(theme);

            themes.push({
                name: theme,
                displayName: theme.charAt(0).toUpperCase() + theme.slice(1),
                count: quotes ? quotes.length : 0,
                endpoint: `/api/quotes/random/${theme}`
            });
        } catch (e) {
            console.error(`Error loading theme ${file}:`, e.message);
        }
    });

    return themes;
};

// --- MODULE EXPORTS (MUST BE LAST) ---
// This exports all the functions defined above.
module.exports = {
    loadAllQuotes,
    loadQuotesByTheme,
    formatQuote,
    getQuoteOfTheDay,
    getAuthors,
    searchQuotes,
    getAvailableThemes
};
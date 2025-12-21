const express = require('express');
const router = express.Router();
const {
  loadAllQuotes,
  loadQuotesByTheme,
  formatQuote,
  getQuoteOfTheDay,
  getAuthors,
  searchQuotes,
  getAvailableThemes
} = require('../utils/helpers');

// Helper function to create consistent API responses
const apiResponse = (success, data, message = '') => {
  return {
    success,
    data,
    message,
    timestamp: new Date().toISOString()
  };
};

// Get all available themes/categories
router.get('/quotes/themes', (req, res) => {
  try {
    const themes = getAvailableThemes();
    res.json(apiResponse(true, themes, 'Available themes retrieved successfully'));
  } catch (error) {
    res.status(500).json(apiResponse(false, null, 'Error retrieving themes'));
  }
});

// Random quote from all themes
router.get('/quotes/random', (req, res) => {
  try {
    const allQuotes = loadAllQuotes();
    if (!allQuotes || allQuotes.length === 0) {
      return res.status(404).json(apiResponse(false, null, 'No quotes available'));
    }
    const randomIndex = Math.floor(Math.random() * allQuotes.length);
    const quote = formatQuote(allQuotes[randomIndex]);
    res.json(apiResponse(true, quote, 'Random quote retrieved successfully'));
  } catch (error) {
    res.status(500).json(apiResponse(false, null, 'Error retrieving random quote'));
  }
});

// Random quote from a specific theme
router.get('/quotes/random/:theme', (req, res) => {
  try {
    const { theme } = req.params;
    const quotes = loadQuotesByTheme(theme);

    if (!quotes || quotes.length === 0) {
      return res.status(404).json(apiResponse(false, null, `Theme '${theme}' not found or has no quotes`));
    }

    const randomIndex = Math.floor(Math.random() * quotes.length);
    const quote = formatQuote(quotes[randomIndex]);
    res.json(apiResponse(true, quote, `Random quote from '${theme}' retrieved successfully`));
  } catch (error) {
    res.status(500).json(apiResponse(false, null, 'Error retrieving quote from theme'));
  }
});

// Quote of the day
router.get('/quotes/quoteoftheday', (req, res) => {
  try {
    const quote = getQuoteOfTheDay();

    if (!quote) {
      return res.status(404).json(apiResponse(false, null, 'Quote of the day not available'));
    }

    const formattedQuote = formatQuote(quote);
    res.json(apiResponse(true, formattedQuote, 'Quote of the day retrieved successfully'));
  } catch (error) {
    res.status(500).json(apiResponse(false, null, 'Error retrieving quote of the day'));
  }
});

// List all authors
router.get('/quotes/authors', (req, res) => {
  try {
    const authors = getAuthors();
    res.json(apiResponse(true, authors, `${authors.length} authors retrieved successfully`));
  } catch (error) {
    res.status(500).json(apiResponse(false, null, 'Error retrieving authors'));
  }
});

// Get quotes by author
router.get('/quotes/author/:author', (req, res) => {
  try {
    const authorName = req.params.author.replace(/-/g, ' ');
    const results = searchQuotes(authorName, 'author');

    if (results.length === 0) {
      return res.status(404).json(apiResponse(false, null, `No quotes found for author '${authorName}'`));
    }

    const formattedResults = results.map(formatQuote);
    res.json(apiResponse(true, formattedResults, `${results.length} quote(s) found for author '${authorName}'`));
  } catch (error) {
    res.status(500).json(apiResponse(false, null, 'Error searching quotes by author'));
  }
});

// Search quotes by keyword
router.get('/quotes/search', (req, res) => {
  try {
    const { keyword } = req.query;

    if (!keyword) {
      return res.status(400).json(apiResponse(false, null, 'Missing required query parameter: keyword'));
    }

    const results = searchQuotes(keyword, 'quote');

    if (results.length === 0) {
      return res.status(404).json(apiResponse(false, null, `No quotes found containing keyword '${keyword}'`));
    }

    const formattedResults = results.map(formatQuote);
    res.json(apiResponse(true, formattedResults, `${results.length} quote(s) found for keyword '${keyword}'`));
  } catch (error) {
    res.status(500).json(apiResponse(false, null, 'Error searching quotes'));
  }
});

module.exports = router;

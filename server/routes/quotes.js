const express = require('express');
const router = express.Router();
const {
  loadAllQuotes,
  loadQuotesByTheme,
  formatQuote,
  getQuoteOfTheDay,
  getAuthors,
  searchQuotes
} = require('../utils/helpers');

router.get('/quotes',(req,res)=>{
  res.json("hello");
})
// Random quote from all themes
router.get('/quotesrandom', (req, res) => {
  const allQuotes = loadAllQuotes();
  const randomIndex = Math.floor(Math.random() * allQuotes.length);
  res.json(formatQuote(allQuotes[randomIndex]));
});

// Random quote from a specific theme
router.get('/quotes/random/:theme', (req, res) => {
  const { theme } = req.params;
  const quotes = loadQuotesByTheme(theme);
  if (!quotes) return res.status(404).json({ error: 'Theme not found' });
  const randomIndex = Math.floor(Math.random() * quotes.length);
  res.json(formatQuote(quotes[randomIndex]));
});

// Quote of the day
router.get('/quotes/quoteoftheday', (req, res) => {
  const quote = getQuoteOfTheDay();
  res.json(formatQuote(quote));
});

// List all authors
router.get('/quotes/authors', (req, res) => {
  res.json(getAuthors());
});

// Get quotes by author
router.get('/quotes/author/:author', (req, res) => {
  const authorName = req.params.author.replace(/-/g, ' ');
  const results = searchQuotes(authorName, 'author');
  if (results.length === 0) return res.status(404).json({ error: 'No quotes found for this author' });
  res.json(results.map(formatQuote));
});

// Search quotes by keyword
router.get('/quotes/search', (req, res) => {
  const { keyword } = req.query;
  if (!keyword) return res.status(400).json({ error: 'keyword query parameter required' });
  const results = searchQuotes(keyword, 'quote');
  if (results.length === 0) return res.status(404).json({ error: 'No quotes found for this keyword' });
  res.json(results.map(formatQuote));
});

module.exports = router;

const fs = require('fs');
const path = require('path');

// Load all quotes from all themes
const loadAllQuotes = () => {
  const quotesDir = path.join(__dirname, '..', 'quotes');
  const files = fs.readdirSync(quotesDir);
  const allQuotes = [];

  files.forEach(file => {
    const theme = file.replace('.json', '');
    const data = JSON.parse(fs.readFileSync(path.join(quotesDir, file)));
    data.forEach(q => allQuotes.push({ ...q, theme }));
  });

  return allQuotes;
};

// Load quotes for a specific theme
const loadQuotesByTheme = (theme) => {
  const filePath = path.join(__dirname, '..', 'quotes', `${theme}.json`);
  if (!fs.existsSync(filePath)) return null;
  const data = JSON.parse(fs.readFileSync(filePath));
  return data;
};

// Format quote like ZenQuotes
const formatQuote = (quoteObj) => {
  return {
    q: quoteObj.quote,
    a: quoteObj.author,
    i: "", // placeholder for author image
    c: quoteObj.quote.length,
    h: `<blockquote>&ldquo;${quoteObj.quote}&rdquo; &mdash; <footer>${quoteObj.author}</footer></blockquote>`
  };
};

// Get deterministic quote of the day
const getQuoteOfTheDay = () => {
  const allQuotes = loadAllQuotes();
  const today = new Date();
  const seed = today.getDate() + today.getMonth() + today.getFullYear();
  const index = seed % allQuotes.length;
  return allQuotes[index];
};

// Get all unique authors
const getAuthors = () => {
  const allQuotes = loadAllQuotes();
  const authorSet = new Set();
  allQuotes.forEach(q => authorSet.add(q.author));
  return Array.from(authorSet).map(a => ({
    a,
    t: a.toLowerCase().replace(/\s+/g, '-'),
    i: "",
    l: `/quotes/author/${a.toLowerCase().replace(/\s+/g, '-')}`
  }));
};

// Search quotes by author or keyword
const searchQuotes = (query, field = 'quote') => {
  const allQuotes = loadAllQuotes();
  const results = allQuotes.filter(q =>
    q[field].toLowerCase().includes(query.toLowerCase())
  );
  return results;
};

module.exports = {
  loadAllQuotes,
  loadQuotesByTheme,
  formatQuote,
  getQuoteOfTheDay,
  getAuthors,
  searchQuotes
};

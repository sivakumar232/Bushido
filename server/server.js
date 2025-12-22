const express = require('express');
const app = express();
const cors = require('cors');
const quotesRoutes = require('./routes/quotes');

app.use(cors());
app.use(express.json());

// Welcome route with API information
app.get('/', (req, res) => {
  res.json({
    name: 'Bushido Quotes API',
    version: '1.0.0',
    description: 'A comprehensive quotes API with various themes and categories',
    endpoints: {
      json: {
        themes: '/api/quotes/themes',
        random: '/api/quotes/random',
        randomByTheme: '/api/quotes/random/:theme',
        quoteOfTheDay: '/api/quotes/quoteoftheday',
        authors: '/api/quotes/authors',
        byAuthor: '/api/quotes/author/:author',
        search: '/api/quotes/search?keyword=YOUR_KEYWORD'
      },
      svg: {
        random: '/api/quotes/random/svg',
        randomByTheme: '/api/quotes/random/:theme/svg',
        quoteOfTheDay: '/api/quotes/quoteoftheday/svg',
        byAuthor: '/api/quotes/author/:author/svg',
        note: 'SVG endpoints support ?theme=dark&width=800 query parameters'
      }
    },
    documentation: 'https://github.com/sivakumar232/bushido'
  });
});

// Quotes API routes
app.use('/api', quotesRoutes);

// 404 handler for undefined routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    data: null,
    message: `Route ${req.method} ${req.url} not found`,
    timestamp: new Date().toISOString()
  });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Global error handler:', err);
  res.status(err.status || 500).json({
    success: false,
    data: null,
    message: err.message || 'Internal server error',
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;

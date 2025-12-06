const express = require('express');
const app = express();
const cors = require('cors');
const quotesRoutes = require('./routes/quotes');

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to Bushido Quotes API!');
});

// Quotes API routes
app.use('/api', quotesRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

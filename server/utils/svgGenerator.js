/**
 * SVG Quote Card Generator
 * Generates beautiful SVG cards for quotes that can be embedded in GitHub READMEs
 */

/**
 * Wraps text to fit within a specified width
 * @param {string} text - The text to wrap
 * @param {number} maxCharsPerLine - Maximum characters per line
 * @returns {Array<string>} Array of text lines
 */
const wrapText = (text, maxCharsPerLine) => {
  const words = text.split(' ');
  const lines = [];
  let currentLine = '';

  words.forEach(word => {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (testLine.length <= maxCharsPerLine) {
      currentLine = testLine;
    } else {
      if (currentLine) lines.push(currentLine);
      currentLine = word;
    }
  });

  if (currentLine) lines.push(currentLine);
  return lines;
};

/**
 * Escapes XML special characters for safe SVG rendering
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
const escapeXml = (text) => {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
};

/**
 * Generates an SVG quote card with modern, minimal styling
 * @param {object} quote - Quote object with title and author
 * @param {object} options - Customization options
 * @param {string} options.theme - 'light' or 'dark' theme
 * @param {number} options.width - Width of the SVG in pixels
 * @returns {string} SVG markup
 */
const generateQuoteSVG = (quote, options = {}) => {
  const {
    theme = 'light',
    width = 800
  } = options;

  // Modern, minimal color palette
  const themes = {
    light: {
      background: '#ffffff',
      borderColor: '#e5e7eb',
      textColor: '#1f2937',
      authorColor: '#6b7280',
      quoteMarkColor: '#667eea',
      accentColor: '#667eea'
    },
    dark: {
      background: '#0f172a',
      borderColor: '#1e293b',
      textColor: '#f1f5f9',
      authorColor: '#94a3b8',
      quoteMarkColor: '#667eea',
      accentColor: '#667eea'
    }
  };

  const currentTheme = themes[theme] || themes.light;

  // Calculate dimensions
  const padding = 50;
  const maxTextWidth = width - (padding * 2) - 80;
  const charsPerLine = Math.floor(maxTextWidth / 11);

  // Wrap quote text
  const quoteLines = wrapText(quote.title, charsPerLine);
  const fontSize = quoteLines.length > 4 ? 22 : quoteLines.length > 2 ? 26 : 30;
  const lineHeight = fontSize * 1.6;

  // Calculate height
  const quoteHeight = quoteLines.length * lineHeight;
  const authorHeight = 35;
  const topPadding = 70;
  const bottomPadding = 60;
  const totalHeight = topPadding + quoteHeight + authorHeight + bottomPadding;

  // Escape text for XML
  const escapedAuthor = escapeXml(quote.author);

  // Generate modern, clean SVG
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${width}" height="${totalHeight}" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <linearGradient id="accentGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:#667eea;stop-opacity:1" />
      <stop offset="100%" style="stop-color:#764ba2;stop-opacity:1" />
    </linearGradient>
  </defs>
  
  <!-- Background with border -->
  <rect width="${width}" height="${totalHeight}" fill="${currentTheme.background}" rx="16"/>
  <rect x="1" y="1" width="${width - 2}" height="${totalHeight - 2}" fill="none" stroke="${currentTheme.borderColor}" stroke-width="2" rx="15"/>
  
  <!-- Accent bar -->
  <rect width="${width}" height="4" fill="url(#accentGrad)" rx="16" />
  
  <!-- Opening quote mark -->
  <text x="${padding}" y="${topPadding - 10}" font-family="Georgia, serif" font-size="60" fill="${currentTheme.quoteMarkColor}" opacity="0.4" font-weight="bold">"</text>
  
  <!-- Quote text -->
  <text font-family="'Inter', 'SF Pro Display', -apple-system, system-ui, sans-serif" font-size="${fontSize}" fill="${currentTheme.textColor}" font-weight="500" letter-spacing="-0.02em">
    ${quoteLines.map((line, index) => {
    const y = topPadding + 10 + (index * lineHeight);
    return `<tspan x="${padding + 50}" y="${y}">${escapeXml(line)}</tspan>`;
  }).join('\n    ')}
  </text>
  
  <!-- Closing quote mark -->
  <text x="${width - padding - 30}" y="${topPadding + quoteHeight + 20}" font-family="Georgia, serif" font-size="60" fill="${currentTheme.quoteMarkColor}" opacity="0.4" font-weight="bold">"</text>
  
  <!-- Divider line -->
  <line x1="${padding + 50}" y1="${topPadding + quoteHeight + 40}" x2="${padding + 150}" y2="${topPadding + quoteHeight + 40}" stroke="url(#accentGrad)" stroke-width="3" stroke-linecap="round"/>
  
  <!-- Author -->
  <text x="${padding + 50}" y="${topPadding + quoteHeight + 70}" font-family="'Inter', -apple-system, system-ui, sans-serif" font-size="18" fill="${currentTheme.authorColor}" font-weight="600">
    ${escapedAuthor}
  </text>
  
  <!-- Bushido branding with link -->
  <a href="https://bushido-quotes.vercel.app" target="_blank">
    <text x="${width - padding - 10}" y="${totalHeight - 25}" font-family="'Inter', sans-serif" font-size="11" fill="${currentTheme.authorColor}" text-anchor="end" font-weight="500" opacity="0.4" style="cursor: pointer;">
      bushido quotes
    </text>
  </a>
</svg>`;
};

module.exports = {
  generateQuoteSVG
};

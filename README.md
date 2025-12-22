# 🎴 Bushido Quotes API

> A free, open-source REST API delivering inspirational quotes from 10+ categories. Perfect for developers, content creators, and anyone seeking daily wisdom.

[![Quote of the Day](https://bushido-api.vercel.app/api/quotes/quoteoftheday/svg?theme=light&width=800)](https://bushido-quotes.vercel.app)

## ✨ Features

- 🎯 **500+ Curated Quotes** - Wisdom, discipline, success, and more
- 🎨 **SVG Quote Cards** - Beautiful, embeddable quote images for GitHub READMEs
- 🌓 **Light & Dark Themes** - Customizable SVG themes
- 🔄 **Quote of the Day** - Deterministic daily quotes
- 🔍 **Advanced Search** - Filter by keyword, author, or theme
- ⚡ **Fast & Free** - No API key required, cached responses
- 📦 **10+ Categories** - Wisdom, discipline, success, leadership, and more

## 🚀 Quick Start

### JSON API (For Developers)

Get a random quote:
```bash
curl https://your-api-url.com/api/quotes/random
```

Response:
```json
{
  "success": true,
  "data": {
    "title": "The only true wisdom is in knowing you know nothing.",
    "author": "Socrates"
  },
  "message": "Random quote retrieved successfully",
  "timestamp": "2025-12-21T17:44:00.000Z"
}
```

### SVG API (For GitHub READMEs)

Embed a dynamic quote in your README:

```markdown
![Quote of the Day](https://your-api-url.com/api/quotes/quoteoftheday/svg)
```

**With customization:**
```markdown
![Wisdom Quote](https://your-api-url.com/api/quotes/random/wisdom/svg?theme=dark&width=600)
```

## 📚 API Documentation

### JSON Endpoints

| Endpoint | Description | Example |
|----------|-------------|---------|
| `GET /api/quotes/random` | Random quote from all themes | [Try it](http://localhost:3000/api/quotes/random) |
| `GET /api/quotes/themes` | List all available themes | [Try it](http://localhost:3000/api/quotes/themes) |
| `GET /api/quotes/random/:theme` | Random quote from specific theme | [Try it](http://localhost:3000/api/quotes/random/wisdom) |
| `GET /api/quotes/quoteoftheday` | Quote of the day (changes every 24h) | [Try it](http://localhost:3000/api/quotes/quoteoftheday) |
| `GET /api/quotes/authors` | List all authors | [Try it](http://localhost:3000/api/quotes/authors) |
| `GET /api/quotes/author/:author` | All quotes by specific author | [Try it](http://localhost:3000/api/quotes/author/socrates) |
| `GET /api/quotes/search?keyword=` | Search quotes by keyword | [Try it](http://localhost:3000/api/quotes/search?keyword=wisdom) |

### SVG Endpoints

| Endpoint | Description | Query Parameters |
|----------|-------------|------------------|
| `GET /api/quotes/random/svg` | Random quote as SVG | `?theme=dark&width=800` |
| `GET /api/quotes/random/:theme/svg` | Theme-specific quote as SVG | `?theme=dark&width=800` |
| `GET /api/quotes/quoteoftheday/svg` | Quote of the day as SVG | `?theme=dark&width=800` |
| `GET /api/quotes/author/:author/svg` | Author quote as SVG | `?theme=dark&width=800` |

**SVG Query Parameters:**
- `theme` - `light` (default) or `dark`
- `width` - Width in pixels (default: `800`)

## 💡 Usage Examples

### JavaScript (Fetch API)

```javascript
fetch('https://your-api-url.com/api/quotes/random')
  .then(response => response.json())
  .then(data => {
    console.log(data.data.title);
    console.log(`— ${data.data.author}`);
  });
```

### Python

```python
import requests

response = requests.get('https://your-api-url.com/api/quotes/random')
data = response.json()

print(data['data']['title'])
print(f"— {data['data']['author']}")
```

### cURL

```bash
curl https://your-api-url.com/api/quotes/random/wisdom
```

### PHP

```php
<?php
$response = file_get_contents('https://your-api-url.com/api/quotes/random');
$data = json_decode($response, true);

echo $data['data']['title'];
echo "— " . $data['data']['author'];
?>
```

### Ruby

```ruby
require 'net/http'
require 'json'

uri = URI('https://your-api-url.com/api/quotes/random')
response = Net::HTTP.get(uri)
data = JSON.parse(response)

puts data['data']['title']
puts "— #{data['data']['author']}"
```

### Go

```go
package main

import (
    "encoding/json"
    "fmt"
    "net/http"
)

type Response struct {
    Success bool `json:"success"`
    Data struct {
        Title  string `json:"title"`
        Author string `json:"author"`
    } `json:"data"`
}

func main() {
    resp, _ := http.Get("https://your-api-url.com/api/quotes/random")
    defer resp.Body.Close()
    
    var data Response
    json.NewDecoder(resp.Body).Decode(&data)
    
    fmt.Println(data.Data.Title)
    fmt.Printf("— %s\n", data.Data.Author)
}
```

## 🎨 SVG Examples

### Light Theme (Default)
![Light Theme Quote](http://localhost:3000/api/quotes/random/svg)

### Dark Theme
![Dark Theme Quote](http://localhost:3000/api/quotes/random/svg?theme=dark)

### Custom Width
![Custom Width Quote](http://localhost:3000/api/quotes/random/wisdom/svg?width=600)

### Quote of the Day
![Quote of the Day](http://localhost:3000/api/quotes/quoteoftheday/svg?theme=dark&width=700)

## 📦 Available Themes

- **wisdom** - Philosophical and thought-provoking quotes
- **discipline** - Quotes about self-control and dedication
- **success** - Motivational quotes about achievement
- **leadership** - Quotes about leading and inspiring others
- **courage** - Quotes about bravery and facing fears
- **perseverance** - Quotes about persistence and resilience
- **mindfulness** - Quotes about awareness and presence
- **growth** - Quotes about personal development
- **creativity** - Quotes about innovation and imagination
- **gratitude** - Quotes about appreciation and thankfulness

## 🛠️ Local Development

### Prerequisites
- Node.js 14+
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/sivakumar232/bushido.git
cd bushido/server

# Install dependencies
npm install

# Start the server
npm start
```

Server will run on `http://localhost:3000`

### Project Structure

```
server/
├── quotes/           # JSON files with quote collections
├── routes/           # API route handlers
├── utils/            # Helper functions and SVG generator
├── server.js         # Main server file
└── package.json
```

## 🌐 Deployment

This API is designed to be deployed on Vercel, Netlify, or any Node.js hosting platform.

### Deploy to Vercel

```bash
npm install -g vercel
vercel
```

See [DEPLOYMENT.md](server/DEPLOYMENT.md) for detailed deployment instructions.

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Add More Quotes** - Submit PRs with new quotes in the appropriate theme files
2. **New Themes** - Suggest or add new quote categories
3. **Bug Fixes** - Report or fix any issues
4. **Documentation** - Improve docs and examples

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Quotes sourced from public domain and attributed to their respective authors
- Inspired by ZenQuotes API and similar quote services
- Built with Express.js and Node.js

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/sivakumar232/bushido/issues)
- **Discussions**: [GitHub Discussions](https://github.com/sivakumar232/bushido/discussions)

---

<div align="center">

**Made with ❤️ by [Sivakumar](https://github.com/sivakumar232)**

⭐ Star this repo if you find it useful!

</div>

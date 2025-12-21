export default function LandingPage({ setCurrentPage }) {
    return (
        <div className="min-h-screen pt-16">
            {/* Hero Section */}
            <section className="relative overflow-hidden py-20 sm:py-32">
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-gray-900 to-pink-900/20"></div>
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="animate-fade-in-up">
                        <h1 className="text-5xl sm:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
                            Bushido Quotes API
                        </h1>
                        <p className="text-xl sm:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
                            Simple, powerful, and free quotes API for your applications.
                            Get inspirational quotes with just one API call.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            <button
                                onClick={() => setCurrentPage('docs')}
                                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg shadow-lg shadow-purple-500/50 hover:shadow-xl hover:shadow-purple-500/60 transform hover:scale-105 transition-all duration-300"
                            >
                                Get Started →
                            </button>
                            <a
                                href="https://github.com/yourusername/bushido"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-8 py-4 bg-gray-800/50 text-white font-semibold rounded-lg border border-gray-700 hover:bg-gray-800 hover:border-purple-500 transition-all duration-300"
                            >
                                View on GitHub
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        Why Choose Bushido?
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            icon="🚀"
                            title="Fast & Reliable"
                            description="Lightning-fast response times with in-memory caching. Built for performance."
                        />
                        <FeatureCard
                            icon="🎯"
                            title="Easy Integration"
                            description="Simple REST API. Just one HTTP request to get started. No authentication needed."
                        />
                        <FeatureCard
                            icon="🎨"
                            title="Multiple Themes"
                            description="10+ categories including motivational, anime, philosophy, wisdom, and more."
                        />
                        <FeatureCard
                            icon="🔍"
                            title="Search & Filter"
                            description="Search by keyword, filter by author, or get quotes from specific themes."
                        />
                        <FeatureCard
                            icon="📅"
                            title="Quote of the Day"
                            description="Get a consistent daily quote that changes automatically every 24 hours."
                        />
                        <FeatureCard
                            icon="💯"
                            title="100% Free"
                            description="Completely free to use. No rate limits, no API keys, no hassle."
                        />
                    </div>
                </div>
            </section>

            {/* Quick Start Section */}
            <section className="py-20 bg-gradient-to-b from-transparent to-gray-900/50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        Quick Start
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                        <CodeExample
                            title="JavaScript"
                            code={`fetch('http://localhost:3000/api/quotes/random')
  .then(res => res.json())
  .then(data => console.log(data));`}
                        />
                        <CodeExample
                            title="Python"
                            code={`import requests

response = requests.get(
  'http://localhost:3000/api/quotes/random'
)
print(response.json())`}
                        />
                    </div>

                    <div className="text-center mt-12">
                        <button
                            onClick={() => setCurrentPage('docs')}
                            className="px-8 py-4 bg-purple-600 text-white font-semibold rounded-lg hover:bg-purple-700 transition-colors shadow-lg shadow-purple-500/30"
                        >
                            View Full Documentation
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 border-t border-gray-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-gray-400">
                    <p>Built with ❤️ by Bushido Team</p>
                    <p className="mt-2 text-sm">Open source and free forever</p>
                </div>
            </footer>
        </div>
    );
}

function FeatureCard({ icon, title, description }) {
    return (
        <div className="group p-6 bg-gray-800/30 border border-gray-700 rounded-xl hover:bg-gray-800/50 hover:border-purple-500 transition-all duration-300 hover:transform hover:scale-105">
            <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {icon}
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
            <p className="text-gray-400">{description}</p>
        </div>
    );
}

function CodeExample({ title, code }) {
    return (
        <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-700">
            <div className="px-4 py-2 bg-gray-800 border-b border-gray-700 flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-300">{title}</span>
                <button
                    onClick={() => navigator.clipboard.writeText(code)}
                    className="text-xs px-3 py-1 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors"
                >
                    Copy
                </button>
            </div>
            <pre className="p-4 overflow-x-auto">
                <code className="text-sm text-gray-300 font-mono">{code}</code>
            </pre>
        </div>
    );
}

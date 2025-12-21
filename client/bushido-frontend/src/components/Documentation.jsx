import { useState } from 'react';

const API_BASE_URL = 'http://localhost:3000/api';

const endpoints = [
    {
        name: 'Get Random Quote',
        method: 'GET',
        url: '/quotes/random',
        description: 'Get a random quote from all themes',
        params: []
    },
    {
        name: 'Get Themes',
        method: 'GET',
        url: '/quotes/themes',
        description: 'Get all available quote themes/categories',
        params: []
    },
    {
        name: 'Random Quote by Theme',
        method: 'GET',
        url: '/quotes/random/:theme',
        description: 'Get a random quote from a specific theme',
        params: [{ name: 'theme', type: 'path', example: 'motivational' }],
        inputRequired: true
    },
    {
        name: 'Quote of the Day',
        method: 'GET',
        url: '/quotes/quoteoftheday',
        description: 'Get the quote of the day (changes every 24 hours)',
        params: []
    },
    {
        name: 'Get All Authors',
        method: 'GET',
        url: '/quotes/authors',
        description: 'Get a list of all available authors',
        params: []
    },
    {
        name: 'Quotes by Author',
        method: 'GET',
        url: '/quotes/author/:author',
        description: 'Get all quotes from a specific author',
        params: [{ name: 'author', type: 'path', example: 'bruce-lee' }],
        inputRequired: true
    },
    {
        name: 'Search Quotes',
        method: 'GET',
        url: '/quotes/search?keyword=',
        description: 'Search quotes by keyword',
        params: [{ name: 'keyword', type: 'query', example: 'courage' }],
        inputRequired: true
    }
];

export default function Documentation() {
    return (
        <div className="min-h-screen pt-16 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                        API Documentation
                    </h1>
                    <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                        Test all endpoints live and see real-time responses.
                        Click "Try It" to make actual API calls.
                    </p>
                </div>

                {/* Base URL */}
                <div className="mb-12 p-6 bg-gray-800/30 border border-gray-700 rounded-xl">
                    <h2 className="text-sm font-semibold text-gray-400 mb-2">BASE URL</h2>
                    <code className="text-lg text-purple-400 font-mono">{API_BASE_URL}</code>
                </div>

                {/* Endpoints */}
                <div className="space-y-6">
                    {endpoints.map((endpoint, index) => (
                        <EndpointCard key={index} endpoint={endpoint} />
                    ))}
                </div>
            </div>
        </div>
    );
}

function EndpointCard({ endpoint }) {
    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [inputValue, setInputValue] = useState('');
    const [showResponse, setShowResponse] = useState(false);

    const handleTryIt = async () => {
        setLoading(true);
        setError(null);
        setResponse(null);
        setShowResponse(true);

        try {
            let url = API_BASE_URL + endpoint.url;

            // Replace path parameters
            if (endpoint.inputRequired) {
                if (!inputValue) {
                    throw new Error('Please provide a value');
                }

                if (endpoint.params[0].type === 'path') {
                    url = url.replace(`:${endpoint.params[0].name}`, inputValue);
                } else if (endpoint.params[0].type === 'query') {
                    url = url + inputValue;
                }
            }

            const res = await fetch(url);
            const data = await res.json();
            setResponse(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const copyUrl = () => {
        let url = API_BASE_URL + endpoint.url;
        if (endpoint.inputRequired && inputValue) {
            if (endpoint.params[0].type === 'path') {
                url = url.replace(`:${endpoint.params[0].name}`, inputValue);
            } else {
                url = url + inputValue;
            }
        }
        navigator.clipboard.writeText(url);
    };

    return (
        <div className="bg-gray-800/30 border border-gray-700 rounded-xl overflow-hidden hover:border-purple-500/50 transition-all duration-300">
            {/* Header */}
            <div className="p-6 border-b border-gray-700">
                <div className="flex items-start justify-between flex-wrap gap-4">
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                            <span className="px-3 py-1 bg-green-500/20 text-green-400 text-sm font-semibold rounded">
                                {endpoint.method}
                            </span>
                            <h3 className="text-xl font-semibold text-white">{endpoint.name}</h3>
                        </div>
                        <p className="text-gray-400 mb-3">{endpoint.description}</p>
                        <div className="flex items-center gap-2">
                            <code className="text-sm text-purple-400 font-mono bg-gray-900 px-3 py-1 rounded">
                                {endpoint.url}
                            </code>
                            <button
                                onClick={copyUrl}
                                className="p-2 text-gray-400 hover:text-white transition-colors"
                                title="Copy URL"
                            >
                                📋
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={handleTryIt}
                        disabled={loading}
                        className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 transform hover:scale-105 transition-all duration-300 shadow-lg shadow-purple-500/30 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                    >
                        {loading ? '⏳ Loading...' : '▶️ Try It'}
                    </button>
                </div>

                {/* Input for parameters */}
                {endpoint.inputRequired && (
                    <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-400 mb-2">
                            {endpoint.params[0].name}
                            <span className="text-gray-500 ml-2">(e.g., {endpoint.params[0].example})</span>
                        </label>
                        <input
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder={endpoint.params[0].example}
                            className="w-full max-w-md px-4 py-2 bg-gray-900 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500 transition-colors"
                        />
                    </div>
                )}
            </div>

            {/* Response */}
            {showResponse && (
                <div className="p-6 bg-gray-900/50">
                    <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-semibold text-gray-400">RESPONSE</h4>
                        {response && (
                            <button
                                onClick={() => navigator.clipboard.writeText(JSON.stringify(response, null, 2))}
                                className="text-xs px-3 py-1 bg-purple-600 text-white rounded hover:bg-purple-700 transition-colors"
                            >
                                Copy Response
                            </button>
                        )}
                    </div>

                    {loading && (
                        <div className="flex items-center justify-center py-8">
                            <div className="animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-transparent"></div>
                        </div>
                    )}

                    {error && (
                        <div className="p-4 bg-red-500/10 border border-red-500/50 rounded-lg">
                            <p className="text-red-400">❌ Error: {error}</p>
                        </div>
                    )}

                    {response && (
                        <pre className="p-4 bg-black/50 border border-gray-700 rounded-lg overflow-x-auto">
                            <code className="text-sm text-green-400 font-mono">
                                {JSON.stringify(response, null, 2)}
                            </code>
                        </pre>
                    )}
                </div>
            )}
        </div>
    );
}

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

export default function Documentation({ isDark }) {
    return (
        <div className="min-h-screen pt-16 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Header */}
                <div className="text-center mb-16">
                    <h1 className={`text-5xl font-bold mb-4 ${isDark ? 'text-white' : 'text-black'}`}>
                        API Documentation
                    </h1>
                    <p className={`text-xl max-w-3xl mx-auto font-medium ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Explore our endpoints with the live testing tool.
                        Professional API for modern developers.
                    </p>
                </div>

                {/* Base URL */}
                <div className={`mb-12 p-8 rounded-3xl border-2 transition-all duration-300 ${isDark ? 'bg-gray-900/50 border-white/10' : 'bg-white border-gray-200 shadow-sm'
                    }`}>
                    <h2 className={`text-xs font-bold mb-3 tracking-widest uppercase ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                        Project Endpoints Base URL
                    </h2>
                    <div className="flex items-center justify-between gap-4 flex-wrap">
                        <code className={`text-xl font-mono font-bold transition-colors ${isDark ? 'text-gray-100' : 'text-gray-900'
                            }`}>
                            {API_BASE_URL}
                        </code>
                        <button
                            onClick={() => navigator.clipboard.writeText(API_BASE_URL)}
                            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border-2 ${isDark
                                    ? 'border-white/20 text-gray-300 hover:bg-white/10 hover:text-white'
                                    : 'border-gray-200 text-gray-700 hover:bg-gray-50 hover:text-black'
                                }`}
                        >
                            Copy Base URL
                        </button>
                    </div>
                </div>

                {/* Endpoints */}
                <div className="space-y-8">
                    {endpoints.map((endpoint, index) => (
                        <EndpointCard key={index} endpoint={endpoint} isDark={isDark} />
                    ))}
                </div>
            </div>
        </div>
    );
}

function EndpointCard({ endpoint, isDark }) {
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

            if (endpoint.inputRequired) {
                if (!inputValue) {
                    throw new Error('Required parameter is missing');
                }

                if (endpoint.params[0].type === 'path') {
                    url = url.replace(`:${endpoint.params[0].name}`, inputValue);
                } else if (endpoint.params[0].type === 'query') {
                    url = url + inputValue;
                }
            }

            const res = await fetch(url);
            if (!res.ok) throw new Error(`API error: ${res.status}`);
            const data = await res.json();
            setResponse(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={`rounded-3xl overflow-hidden border-2 transition-all duration-500 ${isDark
                ? 'bg-gray-900/30 border-white/10 hover:border-white/20 hover:shadow-lg hover:shadow-white/10'
                : 'bg-white border-gray-200 hover:border-gray-400 hover:shadow-xl'
            }`}>
            {/* Header */}
            <div className={`p-8 border-b-2 transition-colors ${isDark ? 'border-white/10' : 'border-gray-100'}`}>
                <div className="flex items-start justify-between flex-wrap gap-6">
                    <div className="flex-1 min-w-[300px]">
                        <div className="flex items-center gap-4 mb-3">
                            <span className={`px-4 py-1.5 text-xs font-black rounded-full border-2 transition-colors ${isDark ? 'bg-white/10 text-gray-200 border-white/20' : 'bg-gray-100 text-gray-900 border-gray-200'
                                }`}>
                                {endpoint.method}
                            </span>
                            <h3 className={`text-2xl font-bold tracking-tight ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
                                {endpoint.name}
                            </h3>
                        </div>
                        <p className={`text-lg mb-6 leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            {endpoint.description}
                        </p>
                        <div className="flex items-center gap-3">
                            <code className={`text-sm font-mono px-4 py-2 rounded-2xl border-2 transition-all ${isDark
                                    ? 'bg-black/50 border-white/10 text-gray-300'
                                    : 'bg-gray-50 border-gray-200 text-gray-700'
                                }`}>
                                {endpoint.url}
                            </code>
                            <button
                                onClick={() => navigator.clipboard.writeText(API_BASE_URL + endpoint.url)}
                                className={`p-2.5 rounded-2xl transition-all border-2 ${isDark
                                        ? 'border-white/10 text-gray-400 hover:text-white hover:bg-white/10'
                                        : 'border-gray-200 text-gray-500 hover:text-black hover:bg-gray-100'
                                    }`}
                                title="Copy Endpoint"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.666 3.888A2.25 2.25 0 0013.5 2.25h-3c-1.03 0-1.9.693-2.166 1.638m7.332 0c.055.194.084.4.084.612v0a.75.75 0 01-.75.75H9a.75.75 0 01-.75-.75v0c0-.212.03-.418.084-.612m7.332 0c.646.049 1.288.11 1.927.184 1.1.128 1.907 1.077 1.907 2.185V19.5a2.25 2.25 0 01-2.25 2.25H6.75A2.25 2.25 0 014.5 19.5V6.257c0-1.108.806-2.057 1.907-2.185a48.208 48.208 0 011.927-.184" />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={handleTryIt}
                        disabled={loading}
                        className={`flex items-center gap-3 px-8 py-4 text-lg font-bold rounded-2xl transition-all duration-300 transform active:scale-95 disabled:opacity-50 ${isDark
                                ? 'bg-white text-black hover:bg-gray-100 hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]'
                                : 'bg-black text-white hover:bg-gray-900 hover:shadow-[0_0_30px_rgba(0,0,0,0.2)]'
                            }`}
                    >
                        {loading ? (
                            <svg className="animate-spin h-6 w-6" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z" />
                            </svg>
                        )}
                        <span>Try It Live</span>
                    </button>
                </div>

                {/* Input for parameters */}
                {endpoint.inputRequired && (
                    <div className={`mt-8 pt-8 border-t-2 border-dashed ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
                        <label className={`block text-xs font-black uppercase tracking-widest mb-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            Required Parameter: {endpoint.params[0].name}
                        </label>
                        <div className="relative max-w-md">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder={`e.g. ${endpoint.params[0].example}`}
                                className={`w-full px-6 py-4 border-2 rounded-2xl font-bold transition-all focus:outline-none focus:ring-4 ${isDark
                                        ? 'bg-black/50 border-white/10 text-gray-100 placeholder-gray-600 focus:ring-white/10'
                                        : 'bg-gray-50 border-gray-200 text-gray-900 placeholder-gray-400 focus:ring-gray-200'
                                    }`}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Response Section */}
            {showResponse && (
                <div className={`p-8 animate-fade-in-up ${isDark ? 'bg-black/50' : 'bg-gray-50'}`}>
                    <div className="flex items-center justify-between mb-6">
                        <h4 className={`text-xs font-black tracking-widest uppercase ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                            JSON Results
                        </h4>
                        <div className="flex items-center gap-3">
                            <span className={`px-3 py-1 text-[10px] font-bold rounded-full border ${response?.success ? 'border-green-500/50 text-green-500 bg-green-500/10' : 'border-red-500/50 text-red-500 bg-red-500/10'
                                }`}>
                                {response ? (response.success ? 'HTTP 200 OK' : 'HTTP ERROR') : 'FETCHING...'}
                            </span>
                            {response && (
                                <button
                                    onClick={() => navigator.clipboard.writeText(JSON.stringify(response, null, 2))}
                                    className={`text-xs font-bold px-4 py-2 rounded-xl transition-all border-2 ${isDark
                                            ? 'border-white/20 text-gray-300 hover:bg-white/10'
                                            : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                                        }`}
                                >
                                    Copy Response
                                </button>
                            )}
                        </div>
                    </div>

                    {error && (
                        <div className={`p-6 border-2 rounded-2xl flex items-center gap-4 ${isDark ? 'bg-red-500/5 border-red-500/30 text-red-400' : 'bg-red-50 border-red-100 text-red-600'
                            }`}>
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6 shrink-0">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                            </svg>
                            <div className="font-bold">Error Processing Request: {error}</div>
                        </div>
                    )}

                    {response && (
                        <div className={`relative group rounded-3xl border-2 transition-all p-2 ${isDark ? 'bg-black/50 border-white/20 elegant-glow' : 'bg-white border-gray-200 shadow-lg'
                            }`}>
                            <pre className="p-6 overflow-x-auto max-h-[400px]">
                                <code className={`text-sm font-mono font-bold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                                    {JSON.stringify(response, null, 2)}
                                </code>
                            </pre>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

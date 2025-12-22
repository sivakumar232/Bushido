import { useState, useEffect } from 'react';
import { API_BASE_URL } from '../config';

export default function LandingPage({ setCurrentPage, isDark }) {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e) => {
            setMousePosition({ x: e.clientX, y: e.clientY });
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="min-h-screen pt-16">
            {/* Hero Section */}
            <section className="relative overflow-hidden py-20 sm:py-32">
                <div className={`absolute inset-0 ${isDark
                    ? 'bg-gradient-to-br from-gray-900 via-black to-gray-900'
                    : 'bg-gradient-to-br from-gray-50 via-white to-gray-50'
                    }`}></div>
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-40"></div>

                {/* Mouse follower effect */}
                <div
                    className="absolute w-96 h-96 rounded-full pointer-events-none transition-all duration-300 ease-out"
                    style={{
                        left: mousePosition.x - 192,
                        top: mousePosition.y - 192,
                        background: isDark
                            ? 'radial-gradient(circle, rgba(255,255,255,0.03) 0%, transparent 70%)'
                            : 'radial-gradient(circle, rgba(0,0,0,0.02) 0%, transparent 70%)',
                    }}
                />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="max-w-4xl mx-auto animate-fade-in-up">
                        <h1 className={`text-5xl sm:text-7xl font-bold mb-6 leading-tight ${isDark ? 'text-white text-glow' : 'text-black'
                            }`}>
                            Add Powerful Quotes to Your App in Seconds
                        </h1>
                        <p className={`text-xl sm:text-2xl mb-8 leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
                            Free REST API delivering inspirational quotes from 10+ categories.
                            No authentication, no rate limits—just copy, paste, and ship.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                            {/* Animated gradient border button */}
                            <div className="gradient-border-btn">
                                <button
                                    onClick={() => setCurrentPage('docs')}
                                    className="gradient-border-btn-inner text-white font-semibold transition-all duration-300 hover:scale-105 w-full"
                                >
                                    Get Started →
                                </button>
                            </div>

                            <a
                                href="https://github.com/sivakumar232/Bushido"
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`px-8 py-4 font-semibold rounded-2xl border-2 transition-all duration-300 ${isDark
                                    ? 'bg-black/30 text-white border-white/20 hover:bg-black/50 hover:border-white/40'
                                    : 'bg-white text-gray-800 border-gray-200 hover:bg-gray-50 hover:border-gray-400 shadow-sm'
                                    }`}
                            >
                                View on GitHub
                            </a>
                        </div>
                    </div>
                </div>
            </section>

            {/* Quote of the Day Section */}
            <QuoteOfTheDay isDark={isDark} />

            {/* Features Section */}
            <section className="py-20 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className={`text-4xl font-bold text-center mb-16 ${isDark ? 'text-white' : 'text-black'}`}>
                        Why Choose Bushido?
                    </h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        <FeatureCard
                            isDark={isDark}
                            icon={<BoltIcon />}
                            title="Fast & Reliable"
                            description="Lightning-fast response times with in-memory caching. Built for performance."
                        />
                        <FeatureCard
                            isDark={isDark}
                            icon={<CheckCircleIcon />}
                            title="Easy Integration"
                            description="Simple REST API. Just one HTTP request to get started. No authentication needed."
                        />
                        <FeatureCard
                            isDark={isDark}
                            icon={<SwatchIcon />}
                            title="Multiple Themes"
                            description="10+ categories including motivational, anime, philosophy, wisdom, and more."
                        />
                        <FeatureCard
                            isDark={isDark}
                            icon={<MagnifyingGlassIcon />}
                            title="Search & Filter"
                            description="Search by keyword, filter by author, or get quotes from specific themes."
                        />
                        <FeatureCard
                            isDark={isDark}
                            icon={<CalendarIcon />}
                            title="Quote of the Day"
                            description="Get a consistent daily quote that changes automatically every 24 hours."
                        />
                        <FeatureCard
                            isDark={isDark}
                            icon={<CurrencyDollarIcon />}
                            title="100% Free"
                            description="Completely free to use. No rate limits, no API keys, no hassle."
                        />
                    </div>
                </div>
            </section>

            {/* Quick Start Section */}
            <section className={`py-20 ${isDark ? 'bg-black' : 'bg-gray-50/50'}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className={`text-4xl font-bold text-center mb-16 ${isDark ? 'text-white' : 'text-black'}`}>
                        Quick Start
                    </h2>

                    <div className="max-w-3xl mx-auto">
                        <MultiLanguageCodeExample isDark={isDark} />
                    </div>

                    <div className="text-center mt-12">
                        <button
                            onClick={() => setCurrentPage('docs')}
                            className={`px-8 py-4 font-semibold rounded-2xl transition-all ${isDark
                                ? 'bg-white text-black hover:bg-gray-100 shadow-lg shadow-white/20'
                                : 'bg-black text-white hover:bg-gray-900 shadow-lg shadow-black/20'
                                }`}
                        >
                            View Full Documentation
                        </button>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className={`py-12 border-t ${isDark ? 'border-white/10' : 'border-gray-200'}`}>
                <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    <p>Built with ❤️ by <a href="https://sivakumarportfolio.vercel.app/"> <span className='text-blue-500 cursor'>@sivakumar</span></a></p>
                    <p className="mt-2 text-sm">Open source and free forever</p>
                </div>
            </footer>
        </div>
    );
}

function QuoteOfTheDay({ isDark }) {
    const [quote, setQuote] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch(`${API_BASE_URL}/quotes/quoteoftheday`)
            .then(res => res.json())
            .then(data => {
                setQuote(data.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, []);

    if (loading) {
        return (
            <section className={`py-16 ${isDark ? 'bg-black' : 'bg-white'}`}>
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="animate-pulse">
                        <div className={`h-6 ${isDark ? 'bg-gray-700' : 'bg-gray-200'} rounded-2xl w-3/4 mx-auto mb-4`}></div>
                        <div className={`h-4 ${isDark ? 'bg-gray-700' : 'bg-gray-200'} rounded-2xl w-1/2 mx-auto`}></div>
                    </div>
                </div>
            </section>
        );
    }

    if (!quote) return null;

    return (
        <section className={`py-16 ${isDark ? 'bg-black' : 'bg-white'}`}>
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className={`p-8 md:p-12 rounded-3xl border-2 transition-all ${isDark
                    ? 'bg-gray-900/50 border-white/10 elegant-glow'
                    : 'bg-gradient-to-br from-gray-50 to-white border-gray-200 shadow-xl'
                    }`}>
                    <div className="text-center">
                        <h3 className={`text-sm font-semibold mb-6 tracking-wider uppercase ${isDark ? 'text-gray-400' : 'text-gray-600'
                            }`}>
                            Quote of the Day
                        </h3>
                        <blockquote className={`text-2xl md:text-3xl font-serif italic mb-6 ${isDark ? 'text-white' : 'text-gray-900'
                            }`}>
                            "{quote.title}"
                        </blockquote>
                        <p className={`text-lg font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'
                            }`}>
                            — {quote.author}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

function FeatureCard({ isDark, icon, title, description }) {
    return (
        <div className={`group p-8 rounded-3xl border-2 transition-all duration-300 hover:transform hover:scale-105 ${isDark
            ? 'bg-gray-900/50 border-white/10 hover:bg-gray-900/80 hover:border-white/20 hover:shadow-lg hover:shadow-white/10'
            : 'bg-white border-gray-100 hover:bg-gray-50 hover:border-gray-300 hover:shadow-xl'
            }`}>
            <div className={`w-12 h-12 mb-4 group-hover:scale-110 transition-transform duration-300 ${isDark ? 'text-white' : 'text-black'
                }`}>
                {icon}
            </div>
            <h3 className={`text-xl font-semibold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{title}</h3>
            <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>{description}</p>
        </div>
    );
}

function MultiLanguageCodeExample({ isDark }) {
    const [selectedLanguage, setSelectedLanguage] = useState('javascript');

    const codeExamples = {
        javascript: `fetch('${API_BASE_URL}/quotes/random')
  .then(res => res.json())
  .then(data => console.log(data));`,
        python: `import requests

response = requests.get(
    '${API_BASE_URL}/quotes/random'
)
print(response.json())`,
        curl: `curl ${API_BASE_URL}/quotes/random`,
        php: `<?php
$response = file_get_contents(
    '${API_BASE_URL}/quotes/random'
);
$data = json_decode($response, true);
print_r($data);`,
        ruby: `require 'net/http'
require 'json'

uri = URI('${API_BASE_URL}/quotes/random')
response = Net::HTTP.get(uri)
data = JSON.parse(response)
puts data`,
        go: `package main

import (
    "encoding/json"
    "fmt"
    "net/http"
)

func main() {
    resp, _ := http.Get("${API_BASE_URL}/quotes/random")
    var data map[string]interface{}
    json.NewDecoder(resp.Body).Decode(&data)
    fmt.Println(data)
}`
    };

    const languages = [
        { value: 'javascript', label: 'JavaScript' },
        { value: 'python', label: 'Python' },
        { value: 'curl', label: 'cURL' },
        { value: 'php', label: 'PHP' },
        { value: 'ruby', label: 'Ruby' },
        { value: 'go', label: 'Go' }
    ];

    return (
        <div className={`rounded-3xl overflow-hidden border-2 ${isDark ? 'bg-gray-900/50 border-white/10' : 'bg-white border-gray-200 shadow-lg'
            }`}>
            <div className={`px-6 py-4 border-b-2 flex items-center justify-between ${isDark ? 'bg-gray-900/80 border-white/10' : 'bg-gray-50 border-gray-200'
                }`}>
                <span className={`text-sm font-semibold ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                    Example Request
                </span>
                <div className="flex items-center gap-4">
                    <select
                        value={selectedLanguage}
                        onChange={(e) => setSelectedLanguage(e.target.value)}
                        className={`px-4 py-2 rounded-xl font-medium transition-all cursor-pointer border-2 ${isDark
                            ? 'bg-gray-900 text-gray-300 border-white/10 hover:bg-gray-800 hover:border-white/20'
                            : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400'
                            } focus:outline-none focus:ring-2 focus:ring-gray-500`}
                    >
                        {languages.map(lang => (
                            <option key={lang.value} value={lang.value}>
                                {lang.label}
                            </option>
                        ))}
                    </select>
                    <button
                        onClick={() => navigator.clipboard.writeText(codeExamples[selectedLanguage])}
                        className={`px-4 py-2 rounded-xl font-medium transition-all ${isDark
                            ? 'bg-white text-black hover:bg-gray-100'
                            : 'bg-black text-white hover:bg-gray-900'
                            }`}
                    >
                        Copy
                    </button>
                </div>
            </div>
            <pre className={`p-6 overflow-x-auto ${isDark ? 'bg-black/50' : 'bg-gray-50'}`}>
                <code className={`text-sm font-mono ${isDark ? 'text-gray-300' : 'text-gray-800'}`}>
                    {codeExamples[selectedLanguage]}
                </code>
            </pre>
        </div>
    );
}

// Icon Components
const BoltIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
);

const CheckCircleIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const SwatchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 00-5.78 1.128 2.25 2.25 0 01-2.4 2.245 4.5 4.5 0 008.4-2.245c0-.399-.078-.78-.22-1.128zm0 0a15.998 15.998 0 003.388-1.62m-5.043-.025a15.994 15.994 0 011.622-3.395m3.42 3.42a15.995 15.995 0 004.764-4.648l3.876-5.814a1.151 1.151 0 00-1.597-1.597L14.156 6.388a15.995 15.995 0 00-4.647 4.763m0 0c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37.996.608 2.296.07 2.572-1.065z" />
    </svg>
);

const MagnifyingGlassIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
    </svg>
);

const CalendarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 15h.008v.008H12V15zm0 2.25h.008v.008H12v-.008zM9.75 15h.008v.008H9.75V15zm0 2.25h.008v.008H9.75v-.008zM7.5 15h.008v.008H7.5V15zm0 2.25h.008v.008H7.5v-.008zm6.75-4.5h.008v.008h-.008v-.008zm0 2.25h.008v.008h-.008V15zm0 2.25h.008v.008h-.008v-.008zm2.25-4.5h.008v.008H16.5v-.008zm0 2.25h.008v.008H16.5V15z" />
    </svg>
);

const CurrencyDollarIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

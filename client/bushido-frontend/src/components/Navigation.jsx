import { Sun, Moon } from 'lucide-react';
import './Navigation.css';

export default function Navigation({ currentPage, setCurrentPage, isDark, toggleTheme }) {
    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-lg border-b transition-colors duration-300 ${isDark ? 'bg-black/90 border-white/10' : 'bg-white/90 border-black/10'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-2">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className={`w-8 h-8 ${isDark ? 'text-white' : 'text-black'}`}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
                        </svg>
                        <h1 className={`text-2xl font-bold tracking-tight ${isDark ? 'text-white' : 'text-black'}`}>
                            Bushido API
                        </h1>
                    </div>

                    <div className="flex space-x-3 items-center">
                        <button
                            onClick={() => setCurrentPage('landing')}
                            className={`px-4 py-2 rounded-xl font-medium transition-all ${currentPage === 'landing'
                                ? isDark
                                    ? 'bg-white text-black shadow-lg shadow-white/20'
                                    : 'bg-black text-white shadow-lg shadow-black/20'
                                : isDark
                                    ? 'text-gray-300 hover:text-white hover:bg-white/10'
                                    : 'text-gray-600 hover:text-black hover:bg-black/5'
                                }`}
                        >
                            Home
                        </button>

                        <button
                            onClick={() => setCurrentPage('docs')}
                            className={`px-4 py-2 rounded-xl font-medium transition-all ${currentPage === 'docs'
                                ? isDark
                                    ? 'bg-white text-black shadow-lg shadow-white/20'
                                    : 'bg-black text-white shadow-lg shadow-black/20'
                                : isDark
                                    ? 'text-gray-300 hover:text-white hover:bg-white/10'
                                    : 'text-gray-600 hover:text-black hover:bg-black/5'
                                }`}
                        >
                            Documentation
                        </button>

                        <button
                            onClick={toggleTheme}
                            className={`p-2 rounded-xl transition-all ${isDark ? 'text-yellow-400 hover:bg-white/10' : 'text-black hover:bg-black/5'}`}
                            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
                        >
                            {isDark ? (
                                <Sun className="w-6 h-6" />
                            ) : (
                                <Moon className="w-6 h-6" />
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}

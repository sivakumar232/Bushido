import './Navigation.css';

export default function Navigation({ currentPage, setCurrentPage }) {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/80 backdrop-blur-lg border-b border-gray-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent">
                            ⚔️ Bushido API
                        </h1>
                    </div>

                    <div className="flex space-x-4">
                        <button
                            onClick={() => setCurrentPage('landing')}
                            className={`px-4 py-2 rounded-lg font-medium transition-all ${currentPage === 'landing'
                                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50'
                                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                                }`}
                        >
                            Home
                        </button>
                        <button
                            onClick={() => setCurrentPage('docs')}
                            className={`px-4 py-2 rounded-lg font-medium transition-all ${currentPage === 'docs'
                                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-500/50'
                                    : 'text-gray-300 hover:text-white hover:bg-gray-800'
                                }`}
                        >
                            Documentation
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}

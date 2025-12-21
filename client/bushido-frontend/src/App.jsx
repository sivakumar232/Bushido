import { useState } from 'react';
import LandingPage from './components/LandingPage';
import Documentation from './components/Documentation';
import Navigation from './components/Navigation';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'dark bg-gray-950' : 'bg-gray-50'}`}>
      <div className={`animated-bg ${!isDark ? 'opacity-20 invert' : ''}`}></div>
      <Navigation
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        isDark={isDark}
        toggleTheme={toggleTheme}
      />

      <main className={isDark ? 'text-white' : 'text-gray-900'}>
        {currentPage === 'landing' ? (
          <LandingPage setCurrentPage={setCurrentPage} isDark={isDark} />
        ) : (
          <Documentation isDark={isDark} />
        )}
      </main>
    </div>
  );
}

export default App;

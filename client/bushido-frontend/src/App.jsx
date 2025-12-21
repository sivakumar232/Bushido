import { useState } from 'react';
import LandingPage from './components/LandingPage';
import Documentation from './components/Documentation';
import Navigation from './components/Navigation';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');

  return (
    <>
      <div className="animated-bg"></div>
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />

      <main>
        {currentPage === 'landing' ? (
          <LandingPage setCurrentPage={setCurrentPage} />
        ) : (
          <Documentation />
        )}
      </main>
    </>
  );
}

export default App;

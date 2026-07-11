import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { LanguageProvider } from './context/LanguageContext';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { CustomCursor } from './components/ui/CustomCursor';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ParticleBackground } from './components/ui/ParticleBackground';
import { MouseGlow } from './components/ui/MouseGlow';
import { ScrollProgress } from './components/ui/ScrollProgress';

// Pages
import { Home } from './pages/Home';
import { Robotrix } from './pages/Robotrix';

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        <CustomCursor />
        <LoadingScreen />
        <ScrollProgress />
        <MouseGlow />
        <ParticleBackground />
        
        <Navbar />
        
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/robotrix" element={<Robotrix />} />
        </Routes>
        
        <Footer />
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import AyurvedaYoga from './pages/AyurvedaYoga';
import Nutrition from './pages/Nutrition';
import MentalHealth from './pages/MentalHealth';
import Blog from './pages/Blog';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-b from-orange-50 to-green-50">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ayurveda-yoga" element={<AyurvedaYoga />} />
            <Route path="/nutrition" element={<Nutrition />} />
            <Route path="/mental-health" element={<MentalHealth />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
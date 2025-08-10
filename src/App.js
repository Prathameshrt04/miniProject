
import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import LandingPage from './pages/LandingPage';
import LearnPage from './pages/LearnPage';
import PredictPage from './pages/PredictPage';
import './index.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Header />
        <Routes>
          <Route exact path="/" element={<LandingPage />} />
          <Route path="/learn" element={<LearnPage />} />
          <Route path="/predict" element={<PredictPage />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
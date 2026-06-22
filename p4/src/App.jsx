import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import LandingPage from './LandingPage';
import ProductList from './ProductList';
import ProductDetail from './ProductDetail';

function App() {
  const [lang, setLang] = useState('en');

  const toggleLang = () => {
    setLang(lang === 'en' ? 'zh_CN' : 'en');
  };

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <div className="App">
        <header className="App-header">
          <div className="header-row">
            <Link to="/" className="header-title-link">
              <h1>Structured Deposit Products</h1>
            </Link>
            <button className="btn-lang" onClick={toggleLang}>
              {lang === 'en' ? '中文' : 'EN'}
            </button>
          </div>
        </header>
        <main className="App-main">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/products" element={<ProductList />} />
            <Route
              path="/products/:id"
              element={<ProductDetail lang={lang} />}
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;

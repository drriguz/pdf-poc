import React, { useState } from 'react';
import { BrowserRouter, Route, Switch, Link } from 'react-router-dom';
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
    <BrowserRouter basename={process.env.PUBLIC_URL || ''}>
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
          <Switch>
            <Route exact path="/" component={LandingPage} />
            <Route exact path="/products" component={ProductList} />
            <Route
              path="/products/:id"
              render={(props) => <ProductDetail {...props} lang={lang} />}
            />
          </Switch>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;

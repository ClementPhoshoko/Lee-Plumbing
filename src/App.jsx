import React from 'react';
import SiteFooter from './components/layout/SiteFooter.jsx';
import SiteHeader from './components/layout/SiteHeader.jsx';
import HomePage from './pages/HomePage.jsx';

function App() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main className="app-main" id="main-content">
        <HomePage />
      </main>
      <SiteFooter />
    </div>
  );
}

export default App;

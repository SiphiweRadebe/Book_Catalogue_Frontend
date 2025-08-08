import React, { useState, useEffect } from 'react';
import AddBook from './components/AddBook';
import BookList from './components/BookList';
import './App.css';

const App = () => {
  const [activeTab, setActiveTab] = useState('list');
  const [books, setBooks] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Add a loading animation
    setTimeout(() => setIsLoaded(true), 500);
  }, []);

  const handleBookAdded = (newBook) => {
    setBooks(prev => [...prev, newBook]);
    // Switch to list view after adding
    setTimeout(() => setActiveTab('list'), 1000);
  };

  return (
    <div className={`app ${isLoaded ? 'loaded' : ''}`}>
      {/* Background Elements */}
      <div className="bg-elements">
        <div className="bg-circle bg-circle-1"></div>
        <div className="bg-circle bg-circle-2"></div>
        <div className="bg-circle bg-circle-3"></div>
      </div>

      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            <span className="title-icon">📚</span>
            Book Catalogue 
            <span className="title-sparkle">✨</span>
          </h1>
          <p className="app-subtitle">Your Digital Library, Reimagined</p>
        </div>
      </header>

      {/* Navigation */}
      <nav className="app-nav">
        <div className="nav-container">
          <button 
            className={`nav-btn ${activeTab === 'list' ? 'active' : ''}`}
            onClick={() => setActiveTab('list')}
          >
            <span className="nav-icon">📖</span>
            My Library
          </button>
          <button 
            className={`nav-btn ${activeTab === 'add' ? 'active' : ''}`}
            onClick={() => setActiveTab('add')}
          >
            <span className="nav-icon">➕</span>
            Add Book
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="app-main">
        <div className="content-container">
          {activeTab === 'list' && (
            <div className="tab-content">
              <BookList books={books} setBooks={setBooks} />
            </div>
          )}
          {activeTab === 'add' && (
            <div className="tab-content">
              <AddBook onBookAdded={handleBookAdded} />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Made with ❤️ for book lovers by Siphiwe Radebe</p>
      </footer>
    </div>
  );
};

export default App;
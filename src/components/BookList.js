import React, { useEffect, useState } from 'react';
import { getBooks, deleteBook } from '../api';

const BookList = ({ books, setBooks }) => {
  const [localBooks, setLocalBooks] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGenre, setSelectedGenre] = useState('all');

  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await getBooks();
      
      if (response.data.success) {
        setLocalBooks(response.data.data);
        if (setBooks) setBooks(response.data.data);
      } else {
        setError(response.data.message || 'Failed to load books');
      }
    } catch (err) {
      console.error('Error fetching books:', err);
      setError('Failed to connect to server');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Are you sure you want to delete "${title}"?`)) {
      return;
    }

    try {
      setDeleting(id);
      const response = await deleteBook(id);
      
      if (response.data.success) {
        setLocalBooks(prev => prev.filter(book => book.id !== id));
        if (setBooks) setBooks(prev => prev.filter(book => book.id !== id));
      } else {
        setError(response.data.message || 'Failed to delete book');
      }
    } catch (err) {
      console.error('Error deleting book:', err);
      setError('Failed to delete book');
    } finally {
      setDeleting(null);
    }
  };

  useEffect(() => {
    fetchBooks();
  }, []);

  // Filter books
  const filteredBooks = localBooks.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = selectedGenre === 'all' || book.genre.toLowerCase() === selectedGenre.toLowerCase();
    return matchesSearch && matchesGenre;
  });

  const genres = ['all', ...new Set(localBooks.map(book => book.genre))];

  if (loading) {
    return (
      <div className="book-list">
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading your amazing library...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="book-list">
      <div className="list-header">
        <h2 className="list-title">
          <span className="title-gradient">Your Library</span>
          <span className="book-count">{filteredBooks.length} books</span>
        </h2>
        
        {/* Search and Filter */}
        <div className="controls">
          <div className="search-container">
            <input
              type="text"
              placeholder="🔍 Search books..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          
          <select
            value={selectedGenre}
            onChange={(e) => setSelectedGenre(e.target.value)}
            className="genre-filter"
          >
            {genres.map(genre => (
              <option key={genre} value={genre}>
                {genre === 'all' ? 'All Genres' : genre}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <div className="error-banner">
          <span className="error-icon">⚠️</span>
          {error}
          <button onClick={() => setError('')} className="error-close">✕</button>
        </div>
      )}

      {filteredBooks.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📚</div>
          <h3>No books found</h3>
          <p>
            {searchTerm || selectedGenre !== 'all' 
              ? 'Try adjusting your search or filter' 
              : 'Start building your digital library!'}
          </p>
        </div>
      ) : (
        <div className="books-grid">
          {filteredBooks.map((book, index) => (
            <div 
              key={book.id} 
              className="book-card"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="book-cover">
                <div className="book-spine"></div>
                <div className="book-content">
                  <h3 className="book-title">{book.title}</h3>
                  <p className="book-author">by {book.author}</p>
                </div>
              </div>
              
              <div className="book-info">
                <div className="book-meta">
                  <span className="book-year">{book.yearPublished}</span>
                  <span className="book-genre">{book.genre}</span>
                </div>
                
                <button 
                  className={`delete-btn ${deleting === book.id ? 'deleting' : ''}`}
                  onClick={() => handleDelete(book.id, book.title)}
                  disabled={deleting === book.id}
                >
                  {deleting === book.id ? '🔄' : '🗑️'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <button onClick={fetchBooks} className="refresh-btn">
        🔄 Refresh Library
      </button>
    </div>
  );
};

export default BookList;
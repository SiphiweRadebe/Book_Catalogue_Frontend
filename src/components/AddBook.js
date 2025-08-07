import React, { useState } from 'react';
import { addBook } from '../api';

const AddBook = ({ onBookAdded }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: '',
    yearPublished: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (error) setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess(false);

    try {
      const bookData = {
        ...formData,
        yearPublished: formData.yearPublished ? parseInt(formData.yearPublished) : 0
      };

      const response = await addBook(bookData);
      
      if (response.data.success) {
        setSuccess(true);
        setFormData({ title: '', author: '', genre: '', yearPublished: '' });
        
        if (onBookAdded) {
          onBookAdded(response.data.data);
        }

        // Hide success message after 3 seconds
        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError(response.data.message || 'Failed to add book');
      }
    } catch (err) {
      console.error('Error adding book:', err);
      setError(err.response?.data?.message || 'Failed to add book');
    } finally {
      setLoading(false);
    }
  };

  const isFormValid = formData.title && formData.author && formData.genre;

  return (
    <div className="add-book">
      <div className="form-header">
        <h2 className="form-title">
          <span className="title-gradient">Add New Book</span>
        </h2>
        <p className="form-subtitle">Share your next great read with the world</p>
      </div>

      {success && (
        <div className="success-banner">
          <span className="success-icon">🎉</span>
          Book added successfully! Welcome to your library.
        </div>
      )}

      {error && (
        <div className="error-banner">
          <span className="error-icon">⚠️</span>
          {error}
          <button onClick={() => setError('')} className="error-close">✕</button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="book-form">
        <div className="form-row">
          <div className="input-group">
            <label htmlFor="title" className="input-label">
              <span className="label-icon">📖</span>
              Book Title
            </label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter the book title..."
              required
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <label htmlFor="author" className="input-label">
              <span className="label-icon">✍️</span>
              Author
            </label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              className="form-input"
              placeholder="Who wrote this masterpiece?"
              required
              disabled={loading}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="input-group">
            <label htmlFor="genre" className="input-label">
              <span className="label-icon">🎭</span>
              Genre
            </label>
            <input
              type="text"
              id="genre"
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              className="form-input"
              placeholder="Fiction, Mystery, Romance..."
              required
              disabled={loading}
            />
          </div>

          <div className="input-group">
            <label htmlFor="yearPublished" className="input-label">
              <span className="label-icon">📅</span>
              Year Published
            </label>
            <input
              type="number"
              id="yearPublished"
              name="yearPublished"
              value={formData.yearPublished}
              onChange={handleChange}
              className="form-input"
              placeholder="2024"
              min="1000"
              max="2030"
              disabled={loading}
            />
          </div>
        </div>

        <button 
          type="submit" 
          className={`submit-btn ${isFormValid ? 'ready' : 'disabled'}`}
          disabled={loading || !isFormValid}
        >
          {loading ? (
            <>
              <span className="btn-spinner"></span>
              Adding to Library...
            </>
          ) : (
            <>
              <span className="btn-icon">📚</span>
              Add to My Library
            </>
          )}
        </button>
      </form>

      {/* Fun little preview */}
      {isFormValid && (
        <div className="book-preview">
          <h4>📖 Preview:</h4>
          <div className="preview-card">
            <strong>{formData.title}</strong> by {formData.author}
            {formData.yearPublished && ` (${formData.yearPublished})`}
            <br />
            <em>{formData.genre}</em>
          </div>
        </div>
      )}
    </div>
  );
};

export default AddBook;
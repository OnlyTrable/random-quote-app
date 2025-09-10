import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchRandomQuote } from '../../redux/slices/quoteSlice';
import styles from './style.module.css';

function QuoteDisplay() {
  const dispatch = useDispatch();
  const { quote, author, isLoading, error } = useSelector((state) => state.quotes);

  useEffect(() => {
    dispatch(fetchRandomQuote());
  }, [dispatch]);

  const handleFetchNewQuote = () => {
    dispatch(fetchRandomQuote());
  };

  if (isLoading) {
    return <div className={styles.loading}>Завантаження...</div>;
  }

  if (error) {
    return <div className={styles.error}>Помилка: {error}</div>;
  }

  return (
    <div className={styles.container}>
      {quote && (
        <blockquote className={styles.quoteCard}>
          <p className={styles.quoteText}>"{quote}"</p>
          <footer className={styles.quoteAuthor}>— {author}</footer>
        </blockquote>
      )}
      <button onClick={handleFetchNewQuote} className={styles.button}>
        Отримати нову цитату
      </button>
    </div>
  );
}

export default QuoteDisplay;
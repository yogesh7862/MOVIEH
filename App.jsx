import React, { useState } from 'react';
import SeriesData from './api/SeriesData.json';

function App() {
  const [query, setQuery] = useState('');

  const filteredSeries = SeriesData.filter(series =>
    series.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h1 style={{ color: '#fff' }}>Search Series</h1>

      <input
        type="text"
        placeholder="Search..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={styles.searchInput}
      />

      <div style={styles.grid}>
        {filteredSeries.map(series => (
          <div key={series.id} style={styles.card}>
            <img src={series.img_url} alt={series.name} style={styles.image} />
            <h2 style={styles.title}>{series.name}</h2>
            <p><strong>Genre:</strong> {series.genre.join(', ')}</p>
            <p><strong>Rating:</strong> {series.rating}</p>
            <p style={styles.description}>{series.description}</p>
            <a href={series.watch_url} target="_blank" rel="noreferrer">
              <button style={styles.button}>Watch Now</button>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
    backgroundColor: '#121212',
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif',
  },
  searchInput: {
    width: '100%',
    maxWidth: '400px',
    padding: '10px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    marginBottom: '20px',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
    gap: '20px',
  },
  card: {
    backgroundColor: '#1e1e1e',
    padding: '15px',
    borderRadius: '10px',
    color: '#fff',
    boxShadow: '0 4px 10px rgba(0, 0, 0, 0.4)',
  },
  image: {
    width: '100%',
    borderRadius: '10px',
    marginBottom: '10px',
  },
  title: {
    fontSize: '20px',
    margin: '10px 0 5px 0',
  },
  description: {
    fontSize: '14px',
    color: '#ccc',
  },
  button: {
    marginTop: '10px',
    padding: '10px 15px',
    backgroundColor: '#ffffff',
    color: '#000',
    border: 'none',
    borderRadius: '5px',
    fontWeight: 'bold',
    cursor: 'pointer',
  },
};

export default App;

import { useState, useEffect } from "react";

import "./App.css";

function App() {
  const [quotes, setQuotes] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function catchquotes() {
      try {
        const res = await fetch("https://api.freeapi.app/api/v1/public/quotes");
        const data = await res.json();
        setQuotes(data.data.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    catchquotes();
  }, []);

  if (loading) return <p className="state-message">Loading quotes...</p>;
  if (error) return <p className="state-message error">Error: {error}</p>;

  return (
    <div className="quotes-page">
      <div className="quotes-heading">
        <h1>Daily Quotes</h1>
        <p>Words that inspire, challenge, and move the soul</p>
      </div>

      {quotes.map((quote) => (
        <div key={quote.id} className="quote-card">
          <p className="quote-content">{quote.content}</p>
          <h3 className="quote-author">{quote.author}</h3>
          <div className="quote-tags">
            <span className="tags-label">Tags:</span>
            {quote.tags.length > 0
              ? quote.tags.map((tag) => (
                  <span key={tag} className="tag-chip">
                    {tag}
                  </span>
                ))
              : <span className="tags-label">No tags</span>}
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;

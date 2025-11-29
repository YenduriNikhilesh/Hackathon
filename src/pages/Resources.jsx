// src/pages/Resources.jsx
import React, { useEffect, useMemo, useState } from "react";

/**
 * Resources page
 * - Displays a list of books (default list included)
 * - Sorts by popularity (stored in localStorage)
 * - Allows simple searching + upvoting (popularity)
 * - Persists popularity to localStorage under key MINDCARE_BOOKS
 */

const STORAGE_KEY = "MINDCARE_BOOKS_v1";

// default books — you can replace these images with local images later if desired
const DEFAULT_BOOKS = [
  {
    id: "b1",
    title: "The Happiness Advantage",
    author: "Shawn Achor",
    desc: "Discover how positivity fuels success and well-being.",
    img: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=900&q=80",
    popularity: 120
  },
  {
    id: "b2",
    title: "The Power of Now",
    author: "Eckhart Tolle",
    desc: "Learn mindfulness and find peace in the present moment.",
    img: "https://images.unsplash.com/photo-1496104679561-38b1d7d5d8b5?auto=format&fit=crop&w=900&q=80",
    popularity: 98
  },
  {
    id: "b3",
    title: "Atomic Habits",
    author: "James Clear",
    desc: "Build small habits that lead to meaningful mental growth.",
    img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=900&q=80",
    popularity: 85
  },
  {
    id: "b4",
    title: "Feeling Good",
    author: "David D. Burns",
    desc: "Cognitive techniques for improving mood and reducing anxiety.",
    img: "https://images.unsplash.com/photo-1512930723581-7bfa73a7121f?auto=format&fit=crop&w=900&q=80",
    popularity: 72
  },
  {
    id: "b5",
    title: "Mind Over Mood",
    author: "Dennis Greenberger & Christine A. Padesky",
    desc: "Practical workbook for managing emotions and thoughts.",
    img: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80",
    popularity: 64
  },
  {
    id: "b6",
    title: "Lost Connections",
    author: "Johann Hari",
    desc: "Explores causes of depression and alternative solutions.",
    img: "https://images.unsplash.com/photo-1529101091764-c3526daf38fe?auto=format&fit=crop&w=900&q=80",
    popularity: 58
  },
  {
    id: "b7",
    title: "The Body Keeps the Score",
    author: "Bessel van der Kolk",
    desc: "Understanding trauma and healing through body-focused approaches.",
    img: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=900&q=80",
    popularity: 110
  },
  {
    id: "b8",
    title: "Daring Greatly",
    author: "Brené Brown",
    desc: "Vulnerability, courage, and building resilient relationships.",
    img: "https://images.unsplash.com/photo-1516972810927-80185027ca84?auto=format&fit=crop&w=900&q=80",
    popularity: 66
  },
  {
    id: "b9",
    title: "Wherever You Go, There You Are",
    author: "Jon Kabat-Zinn",
    desc: "Introduction to mindfulness meditation for everyday life.",
    img: "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80",
    popularity: 50
  }
];

function readBooksFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function writeBooksToStorage(list) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  } catch (e) {
    console.error("Failed to save books to storage", e);
  }
}

export default function Resources() {
  const [books, setBooks] = useState(() => {
    const stored = readBooksFromStorage();
    return stored && Array.isArray(stored) ? stored : DEFAULT_BOOKS;
  });

  const [query, setQuery] = useState("");
  const [onlyTop, setOnlyTop] = useState(false);

  // persist when books change (popularity updates)
  useEffect(() => {
    writeBooksToStorage(books);
  }, [books]);

  // upvote handler increases popularity and reorders
  function handleUpvote(bookId) {
    setBooks(prev => {
      const next = prev.map(b => b.id === bookId ? { ...b, popularity: (b.popularity || 0) + 1 } : b);
      // sort descending by popularity
      next.sort((a,b) => (b.popularity || 0) - (a.popularity || 0));
      return [...next];
    });
  }

  // computed filtered & sorted list
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = books.filter(b => {
      if (onlyTop && (b.popularity || 0) < 60) return false; // example threshold
      if (!q) return true;
      return b.title.toLowerCase().includes(q) || b.author.toLowerCase().includes(q) || b.desc.toLowerCase().includes(q);
    });
    // ensure sorted by popularity
    filtered.sort((a,b) => (b.popularity || 0) - (a.popularity || 0));
    return filtered;
  }, [books, query, onlyTop]);

  // reset to default list (clears popularity changes)
  function resetToDefaults() {
    if (!confirm("Reset list to defaults (this removes local popularity changes)?")) return;
    setBooks(DEFAULT_BOOKS.map(b => ({ ...b })));
    writeBooksToStorage(DEFAULT_BOOKS);
  }

  return (
    <section style={{ paddingTop: 36, paddingBottom: 60 }}>
      <div className="container" style={{ maxWidth: 1100 }}>
        <h2 style={{ textAlign: "center" }}>Resources Library</h2>
        <p className="small-muted center" style={{ marginTop: 8 }}>
          Books and guides to understand mental well-being. Sorted by popularity (you can upvote a book).
        </p>

        <div style={{ display: "flex", gap: 12, marginTop: 18, alignItems: "center", flexWrap: "wrap" }}>
          <input
            placeholder="Search title, author or description..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            style={{ flex: 1, padding: 12, borderRadius: 10, border: "1px solid #e6e9f2" }}
          />

          <label style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <input type="checkbox" checked={onlyTop} onChange={e => setOnlyTop(e.target.checked)} />
            Show only popular
          </label>

          <button className="btn btn-secondary" onClick={() => { setQuery(""); setOnlyTop(false); }}>Clear</button>
          <button className="btn btn-secondary" onClick={resetToDefaults}>Reset defaults</button>
        </div>

        <div style={{ marginTop: 22, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 18 }}>
          {visible.map(book => (
            <article key={book.id} className="card" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ position: "relative" }}>
                <img src={book.img} alt={book.title} style={{ width: "100%", height: 160, objectFit: "cover", borderRadius: 10 }} />
                <div style={{ position: "absolute", right: 12, top: 12 }}>
                  <div style={{ background: "rgba(0,0,0,0.6)", color: "white", padding: "6px 10px", borderRadius: 999, fontWeight: 700 }}>
                    ★ {book.popularity || 0}
                  </div>
                </div>
              </div>

              <div style={{ padding: "0 6px 12px" }}>
                <h3 style={{ margin: "4px 0 6px" }}>{book.title}</h3>
                <div className="small-muted" style={{ marginBottom: 8 }}>{book.author}</div>
                <p style={{ color: "var(--muted)", marginBottom: 12 }}>{book.desc}</p>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      className="btn btn-primary"
                      onClick={() => {
                        // simulate "open/read" — you could link to a detail page
                        alert(`${book.title}\n\nA short book detail view can be implemented here.`);
                      }}
                    >
                      Read more
                    </button>

                    <button className="btn btn-secondary" onClick={() => handleUpvote(book.id)}>
                      Upvote
                    </button>
                  </div>

                  <div style={{ textAlign: "right", color: "var(--muted)" }}>
                    <div style={{ fontWeight: 700 }}>{book.popularity || 0} votes</div>
                    <div style={{ fontSize: 12 }}>Popularity</div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {visible.length === 0 && (
          <div style={{ marginTop: 18 }} className="card">
            <div className="small-muted" style={{ textAlign: "center" }}>No books found for your search.</div>
          </div>
        )}
      </div>
    </section>
  );
}
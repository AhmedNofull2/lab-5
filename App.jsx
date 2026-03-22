import React, { useState } from "react";
import "./App.css";

function Stars({ value }) {
  return <div className="stars">{"⭐".repeat(value)}</div>;
}

function MovieItem({ movie, onRemove }) {
  return (
    <li className="movie-card">
      <h2>{movie.title}</h2>
      <Stars value={movie.rating} />
      {movie.comment && <p>{movie.comment}</p>}
      <button className="remove-btn" onClick={() => onRemove(movie.id)}>
        Remove
      </button>
    </li>
  );
}

function MovieForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [rating, setRating] = useState(3);
  const [comment, setComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onAdd({
      id: Date.now(),
      title: title.trim(),
      rating: Number(rating),
      comment: comment.trim(),
    });

    setTitle("");
    setRating(3);
    setComment("");
  };

  return (
    <form className="movie-form" onSubmit={handleSubmit}>
      <input type="text" placeholder="Movie title" value={title} onChange={(e) => setTitle(e.target.value)} />
      <select value={rating} onChange={(e) => setRating(e.target.value)}>
        <option value="1">1 star</option>
        <option value="2">2 stars</option>
        <option value="3">3 stars</option>
        <option value="4">4 stars</option>
        <option value="5">5 stars</option>
      </select>
      <textarea placeholder="Comment (optional)" rows="4" value={comment} onChange={(e) => setComment(e.target.value)} />
      <button type="submit" className="add-btn">Add Movie</button>
    </form>
  );
}

export default function App() {
  const [movies, setMovies] = useState([]);

  const addMovie = (movie) => setMovies((prev) => [...prev, movie]);
  const removeMovie = (id) => setMovies((prev) => prev.filter((m) => m.id !== id));

  return (
    <div className="container">
      <h1>Movies Watch List</h1>
      <MovieForm onAdd={addMovie} />
      <ul className="movie-list">
        {movies.map((movie) => (
          <MovieItem key={movie.id} movie={movie} onRemove={removeMovie} />
        ))}
      </ul>
      {movies.length === 0 && <p>No movies yet. Add one above.</p>}
    </div>
  );
}

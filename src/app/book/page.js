"use client";
import React, { useEffect, useState } from "react";
import BookCard from "../components/BookCard";

export default function BookPage() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/book")
      .then((res) => res.json())
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching books:", err);
        setLoading(false);
      });
  }, []);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "20px",
        padding: "20px",
      }}
    >
      {loading ? (
        [...Array(8)].map((_, index) => (
          <BookCard key={index} loading={true} />
        ))
      ) : (
        books.map((b) => (
          <BookCard
            key={b.id}
            title={b.title}
            author={b.author}
            genre={b.genre}
            image={b.image}
            id={b.id}
            overview={b.overview}
            loading={false}
          />

        ))
      )}
    </div>
  );
}
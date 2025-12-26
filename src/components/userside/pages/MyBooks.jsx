/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "./MyBooks.css";

const BASE_URL = "http://localhost:3000";

function MyBooks() {
  const navigate = useNavigate();
  const [groupedBooks, setGroupedBooks] = useState([]);

  useEffect(() => {
    const isAuth = localStorage.getItem("isAuth") === "true";
    const user = JSON.parse(localStorage.getItem("currentUser"));

    if (!isAuth || !user) {
      navigate("/login", { replace: true });
      return;
    }

    groupBooks(user.myBooks || []);
  }, []);

  const groupBooks = (books) => {
    const grouped = Object.values(
      books.reduce((acc, b) => {
        acc[b.id] = acc[b.id]
          ? { ...acc[b.id], qty: acc[b.id].qty + 1 }
          : { ...b, qty: 1 };
        return acc;
      }, {})
    );
    setGroupedBooks(grouped);
  };

  const handleRemoveOne = async (bookId) => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    const myBooks = [...(user.myBooks || [])];
    const index = myBooks.findIndex((b) => b.id === bookId);
    if (index === -1) return;

    myBooks.splice(index, 1);
    const bookRes = await axios.get(`${BASE_URL}/books/${bookId}`);
    await axios.patch(`${BASE_URL}/books/${bookId}`, {
      count: Number(bookRes.data.count) + 1,
    });
    await axios.patch(`${BASE_URL}/users/${user.id}`, { myBooks });
    localStorage.setItem("currentUser", JSON.stringify({ ...user, myBooks }));
    groupBooks(myBooks);
  };

  const handleRemoveAll = async () => {
    const user = JSON.parse(localStorage.getItem("currentUser"));
    const myBooks = user.myBooks || [];

    for (let book of myBooks) {
      const res = await axios.get(`${BASE_URL}/books/${book.id}`);
      await axios.patch(`${BASE_URL}/books/${book.id}`, {
        count: Number(res.data.count) + 1,
      });
    }

    await axios.patch(`${BASE_URL}/users/${user.id}`, { myBooks: [] });
    localStorage.setItem(
      "currentUser",
      JSON.stringify({ ...user, myBooks: [] })
    );
    setGroupedBooks([]);
  };

  return (
    <div className="mybooks-page mt-5">
      <div className="header-row">
        <h1>📙 My Library</h1>
        {groupedBooks.length > 0 && (
          <button className="clear-btn" onClick={handleRemoveAll}>
            Clear All
          </button>
        )}
      </div>

      {groupedBooks.length ? (
        <div className="book-grid">
          {groupedBooks.map((book) => (
            <div className="book-card" key={book.id}>
              <img src={book.image} alt={book.name} />
              <h3>{book.name}</h3>
              <p className="author">{book.author}</p>
              <p className="qty">Qty: {book.qty}</p>

              <button
                className="return-btn"
                onClick={() => handleRemoveOne(book.id)}
              >
                Return Book
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>Your Library is Empty</h3>
          <button onClick={() => navigate("/")}>Browse Books</button>
        </div>
      )}
    </div>
  );
}

export default MyBooks;

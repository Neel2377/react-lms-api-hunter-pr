import React, { useMemo, useState } from "react";
import axios from "axios";
import "./Dashboard.css";

const BASE_URL = "http://localhost:3000";

function Dashboard({ books = [], users = [], setUsers }) {
  /* ===================== STATS ===================== */
  const stats = useMemo(() => {
    const totalBooks = books.length;
    const categories = new Set(books.map((b) => b.category)).size;
    const borrowed = books.filter((b) => Number(b.count) === 0).length;
    const available = books.filter((b) => Number(b.count) > 0).length;
    const totalStock = books.reduce((sum, b) => sum + Number(b.count || 0), 0);
    const totalUsers = users.length;

    return [
      { label: "Total Books", value: totalBooks, bg: "primary", icon: "📚" },
      { label: "Categories", value: categories, bg: "info", icon: "📂" },
      { label: "Borrowed", value: borrowed, bg: "danger", icon: "📕" },
      { label: "Available", value: available, bg: "success", icon: "📗" },
      { label: "Total Stock", value: totalStock, bg: "warning", icon: "📦" },
      { label: "Users", value: totalUsers, bg: "dark", icon: "👤" },
    ];
  }, [books, users]);

  /* ===================== RECENT BOOKS ===================== */
  const recentBooks = books.slice(-10).reverse();
  const booksPerPage = 5;
  const [currentBookPage, setCurrentBookPage] = useState(1);

  const totalBookPages = Math.ceil(recentBooks.length / booksPerPage);
  const startBookIndex = (currentBookPage - 1) * booksPerPage;
  const paginatedRecentBooks = recentBooks.slice(
    startBookIndex,
    startBookIndex + booksPerPage
  );

  /* ===================== RECENT USERS ===================== */
  const recentUsers = users.slice(-10).reverse();

  /* ===================== DELETE USER (JSON-SERVER) ===================== */
  const handleDeleteUser = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;

    await axios.delete(`${BASE_URL}/users/${id}`);

    const updatedUsers = users.filter((u) => u.id !== id);
    setUsers(updatedUsers);

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    if (currentUser?.id === id) {
      localStorage.removeItem("currentUser");
      localStorage.removeItem("isAuth");
    }
  };

  return (
    <div className="admin-dashboard mt-5">
      {/* ===== HEADER ===== */}
      <div className="dashboard-header">
        <h1 className="dashboard-title">Dashboard Overview</h1>
      </div>

      {/* ===== STATS ===== */}
      <div className="stats-grid gap-3 p-0 text-white">
        {stats.map((s) => (
          <div className={`stat-card bg-${s.bg}`} key={s.label}>
            <span className="stat-icon">{s.icon}</span>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label text-white fw-bold m-auto mx-0">
              {s.label}
            </div>
          </div>
        ))}
      </div>

      {/* ===== RECENT BOOKS ===== */}
      <div className="content-card books-card">
        <h3 className="text-center">Recent Books</h3>

        <table className="table table-bordered table-striped table-responsive table-hover text-center">
          <thead>
            <tr>
              <th className="fw-bold">#</th>
              <th className="fw-bold">Book</th>
              <th className="fw-bold">Author</th>
              <th className="fw-bold">Stock</th>
              <th className="fw-bold">Status</th>
            </tr>
          </thead>
          <tbody>
            {paginatedRecentBooks.length ? (
              paginatedRecentBooks.map((b, i) => (
                <tr key={b.id}>
                  <td>{startBookIndex + i + 1}</td>
                  <td>{b.name}</td>
                  <td>{b.author}</td>
                  <td>{b.count}</td>
                  <td>{Number(b.count) === 0 ? "Borrowed" : "Available"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No books available</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* PAGINATION */}
        {totalBookPages > 1 && (
          <div className="pagination-controls">
            <button
              disabled={currentBookPage === 1}
              onClick={() => setCurrentBookPage((p) => p - 1)}
            >
              Prev
            </button>

            <span>
              Page {currentBookPage} of {totalBookPages}
            </span>

            <button
              disabled={currentBookPage === totalBookPages}
              onClick={() => setCurrentBookPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        )}
      </div>

      {/* ===== RECENT USERS ===== */}
      <div className="content-card users-card">
        <h3 className="text-center">Recent Users</h3>

        <table className="table table-bordered table-responsive table-striped table-hover text-center">
          <thead>
            <tr>
              <th className="fw-bold">#</th>
              <th className="fw-bold">User</th>
              <th className="fw-bold">Email</th>
              <th className="fw-bold">Role</th>
              <th className="fw-bold">Action</th>
            </tr>
          </thead>
          <tbody>
            {recentUsers.length ? (
              recentUsers.map((u, i) => (
                <tr key={u.id}>
                  <td>{i + 1}</td>
                  <td>{u.username}</td>
                  <td>{u.email}</td>
                  <td>{u.role || "User"}</td>
                  <td>
                    <button
                      className="btn btn-danger mx-auto py-1 px-2"
                      type="button"
                      onClick={() => handleDeleteUser(u.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5">No users found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Dashboard;

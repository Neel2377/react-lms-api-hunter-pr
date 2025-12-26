/* eslint-disable react-hooks/immutability */
/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable react-hooks/static-components */
import {
  Routes,
  Route,
  Navigate,
  useNavigate,
  useLocation,
} from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";

/* ===== ADMIN ===== */
import Header from "./components/admin/Header";
import Dashboard from "./components/admin/pages/Dashboard";
import AddBook from "./components/admin/pages/AddBook";
import ViewBooks from "./components/admin/pages/ViewBooks";
import AdminLogin from "./components/admin/pages/AdminLogin";

/* ===== USER ===== */
import Home from "./components/userside/pages/Home";
import Login from "./components/userside/Login";
import Signup from "./components/userside/Signup";
import UserHeader from "./components/userside/UserHeader";
import UserFooter from "./components/userside/UserFooter";
import MyBooks from "./components/userside/pages/MyBooks";
import MyProfile from "./components/userside/pages/MyProfile";

const BASE_URL = "http://localhost:3000";

function App() {
  const [book, setBook] = useState({});
  const [list, setList] = useState([]);
  const [users, setUsers] = useState([]);
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const location = useLocation();

  const isAuth = localStorage.getItem("isAuth") === "true";
  const isAdminLoggedIn = localStorage.getItem("isAdminLoggedIn") === "true";

  const isUserPage =
    !location.pathname.startsWith("/admin") &&
    location.pathname !== "/login" &&
    location.pathname !== "/signup";

  /* ===== FETCH DATA FROM JSON-SERVER ===== */
  useEffect(() => {
    fetchBooks();
    fetchUsers();
  }, []);

  const fetchBooks = async () => {
    const res = await axios.get(`${BASE_URL}/books`);
    setList(res.data);
  };

  const fetchUsers = async () => {
    const res = await axios.get(`${BASE_URL}/users`);
    setUsers(res.data);
  };

  /* ===== LOGOUT ===== */
  const handleUserLogout = () => {
    localStorage.removeItem("isAuth");
    localStorage.removeItem("currentUser");
    navigate("/login", { replace: true });
  };

  const handleAdminLogout = () => {
    localStorage.removeItem("isAdminLoggedIn");
    navigate("/admin-login", { replace: true });
  };

  /* ===== BOOK CRUD ===== */
  const handleAddBookSubmit = async (e) => {
    e.preventDefault();

    if (book.id) {
      await axios.put(`${BASE_URL}/books/${book.id}`, book);
    } else {
      await axios.post(`${BASE_URL}/books`, book);
    }

    setBook({});
    setErrors({});
    fetchBooks();
    navigate("/view-books");
  };

  const handleDeleteBook = async (id) => {
    await axios.delete(`${BASE_URL}/books/${id}`);
    fetchBooks();
  };

  const handleEditBook = async (id) => {
    const res = await axios.get(`${BASE_URL}/books/${id}`);
    setBook(res.data);
    navigate("/add-book");
  };

  const ProtectedUserRoute = ({ children }) =>
    isAuth ? children : <Navigate to="/login" />;

  return (
    <>
      {isAdminLoggedIn && <Header onLogout={handleAdminLogout} />}
      {isUserPage && <UserHeader onLogout={handleUserLogout} />}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/my-books"
          element={
            <ProtectedUserRoute>
              <MyBooks />
            </ProtectedUserRoute>
          }
        />

        <Route
          path="/myprofile"
          element={
            <ProtectedUserRoute>
              <MyProfile />
            </ProtectedUserRoute>
          }
        />

        <Route
          path="/login"
          element={isAuth ? <Navigate to="/" /> : <Login />}
        />
        <Route
          path="/signup"
          element={isAuth ? <Navigate to="/" /> : <Signup />}
        />

        <Route
          path="/admin-login"
          element={isAdminLoggedIn ? <Navigate to="/admin" /> : <AdminLogin />}
        />

        <Route
          path="/admin"
          element={
            isAdminLoggedIn ? (
              <Dashboard books={list} users={users} />
            ) : (
              <Navigate to="/admin-login" />
            )
          }
        />

        <Route
          path="/add-book"
          element={
            isAdminLoggedIn ? (
              <AddBook
                book={book}
                errors={errors}
                handleChange={(e) =>
                  setBook({ ...book, [e.target.name]: e.target.value })
                }
                handleSubmit={handleAddBookSubmit}
              />
            ) : (
              <Navigate to="/admin-login" />
            )
          }
        />

        <Route
          path="/view-books"
          element={
            isAdminLoggedIn ? (
              <ViewBooks
                list={list}
                handleDelete={handleDeleteBook}
                handleEdit={handleEditBook}
              />
            ) : (
              <Navigate to="/admin-login" />
            )
          }
        />
      </Routes>

      {isUserPage && <UserFooter />}
    </>
  );
}

export default App;

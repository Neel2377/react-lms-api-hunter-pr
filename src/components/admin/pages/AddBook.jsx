import React, { useEffect, useState } from "react";
import "./AddBook.css";

function AddBook({ handleChange, handleSubmit, book }) {
  useEffect(() => {
    document.body.classList.add("admin-active");
    return () => document.body.classList.remove("admin-active");
  }, []);

  const [errors, setErrors] = useState({});
  const categories = [
    "Novel",
    "Science",
    "History",
    "Biography",
    "Technology",
    "Art",
    "Music",
    "Sports",
  ];
  const isEdit = !!book.id;

  const validate = () => {
    const newErrors = {};
    if (!book.name?.trim()) newErrors.name = "Book name is required";
    if (!book.category) newErrors.category = "Select category";
    if (!book.author?.trim()) newErrors.author = "Author name is required";
    if (!book.count || book.count < 1 || book.count > 10)
      newErrors.count = "Stock must be between 1-10";
    if (!book.image?.trim()) newErrors.image = "Image URL is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    handleSubmit(e);
  };

  const onChange = (e) => {
    handleChange(e);
    setErrors((p) => ({ ...p, [e.target.name]: "" }));
  };

  return (
    <div className="add-book-wrapper">
      <h1 className="form-title">{isEdit ? "Edit Book" : "Add New Book"}</h1>
      <p className="form-subtitle">
        {isEdit ? "Update existing details" : "Add a new book to the catalog"}
      </p>

      <form className="form-card" onSubmit={onSubmit} noValidate>
        {/* INPUTS */}
        {[
          {
            label: "Book Name :",
            type: "text",
            name: "name",
            placeholder: "Enter book title...",
          },
          {
            label: "Author :",
            type: "text",
            name: "author",
            placeholder: "Author name...",
          },
          {
            label: "Stock :",
            type: "number",
            name: "count",
            placeholder: "1-10",
            min: 1,
            max: 10,
          },
          {
            label: "Image URL :",
            type: "url",
            name: "image",
            placeholder: "https://example.com/image.jpg",
          },
        ].map((field) => (
          <div className="form-item" key={field.name}>
            <label>{field.label}</label>
            <input
              type={field.type}
              name={field.name}
              value={book[field.name] || ""}
              onChange={onChange}
              className={errors[field.name] ? "error" : ""}
              placeholder={field.placeholder}
              min={field.min}
              max={field.max}
            />
            {errors[field.name] && (
              <p className="error-text">{errors[field.name]}</p>
            )}
          </div>
        ))}

        {/* CATEGORY */}
        <div className="form-item">
          <label>Category :</label>
          <select
            name="category"
            value={book.category || ""}
            onChange={onChange}
            className={errors.category ? "error" : ""}
          >
            <option value="" disabled>
              Select category
            </option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.category && <p className="error-text">{errors.category}</p>}
        </div>

        {/* IMAGE PREVIEW */}
        {book.image && !errors.image && (
          <div className="preview-box">
            <img
              src={book.image}
              alt="Book cover"
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/120x160?text=No+Image";
              }}
            />
          </div>
        )}

        <button className="submit-btn">
          {isEdit ? "Update Book" : "Add Book"}
        </button>
      </form>
    </div>
  );
}

export default AddBook;

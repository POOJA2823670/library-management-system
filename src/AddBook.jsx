import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddBook() {
  const navigate = useNavigate();

  const [book, setBook] = useState({
    bookId: "",
    title: "",
    author: "",
    category: "",
  });

  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      await axios.post("http://localhost:5000/addbook", book);

      alert("Book Added Successfully");

      navigate("/viewbooks");
    } catch (err) {
      console.log(err);
      alert("Error Adding Book");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#f4f6f9",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          backgroundColor: "white",
          width: "450px",
          padding: "30px",
          borderRadius: "15px",
          boxShadow: "0px 4px 15px rgba(0,0,0,0.2)",
        }}
      >
        <h1 style={{ textAlign: "center", color: "#003366" }}>
          📚 Add Book
        </h1>

        <input
          type="text"
          name="bookId"
          placeholder="Book ID"
          value={book.bookId}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="text"
          name="title"
          placeholder="Book Title"
          value={book.title}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={book.author}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="text"
          name="category"
          placeholder="Category"
          value={book.category}
          onChange={handleChange}
          style={inputStyle}
        />

        <button onClick={handleSubmit} style={buttonStyle}>
          Add Book
        </button>

        <button
          onClick={() => navigate("/dashboard")}
          style={{
            ...buttonStyle,
            backgroundColor: "#6c757d",
            marginTop: "10px",
          }}
        >
          Back
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "8px",
  border: "1px solid #ccc",
  boxSizing: "border-box",
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  backgroundColor: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "8px",
  fontSize: "16px",
  cursor: "pointer",
};

export default AddBook;
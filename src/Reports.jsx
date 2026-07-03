import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Reports() {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    const res = await axios.get("http://localhost:5000/books");
    setBooks(res.data);
  };

  return (
    <div
      style={{
        background: "#f5f5f5",
        minHeight: "100vh",
        padding: "40px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "10px",
          width: "500px",
          margin: "auto",
          textAlign: "center",
          boxShadow: "0px 0px 10px rgba(0,0,0,.2)",
        }}
      >
        <h2 style={{ color: "#0d6efd" }}>📚 Library Reports</h2>

        <h1>{books.length}</h1>

        <p>Total Books Available</p>

        <button
          onClick={() => navigate("/dashboard")}
          style={{
            background: "#0d6efd",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Back
        </button>
      </div>
    </div>
  );
}

export default Reports;
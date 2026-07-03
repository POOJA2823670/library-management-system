import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditBook() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [book, setBook] = useState({
    bookId: "",
    title: "",
    author: "",
    category: "",
  });

  useEffect(() => {
    fetchBook();
  }, []);

  const fetchBook = async () => {
    try {
      const res = await axios.get("http://localhost:5000/books");

      const selectedBook = res.data.find((item) => item._id === id);

      if (selectedBook) {
        setBook(selectedBook);
      }
    } catch (err) {
      console.log(err);
      alert("Error Loading Book");
    }
  };

  const handleChange = (e) => {
    setBook({
      ...book,
      [e.target.name]: e.target.value,
    });
  };

  const handleUpdate = async () => {
    try {
      await axios.put(`http://localhost:5000/updatebook/${id}`, book);

      alert("Book Updated Successfully");

      navigate("/viewbooks");
    } catch (err) {
      console.log(err);
      alert("Error Updating Book");
    }
  };

  return (
    <div
      style={{
        backgroundColor: "#f5f5f5",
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
          borderRadius: "10px",
          boxShadow: "0px 0px 10px rgba(0,0,0,0.2)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#0d6efd",
          }}
        >
          Edit Book
        </h2>

        <input
          type="text"
          name="bookId"
          value={book.bookId}
          onChange={handleChange}
          placeholder="Book ID"
          style={inputStyle}
        />

        <input
          type="text"
          name="title"
          value={book.title}
          onChange={handleChange}
          placeholder="Book Name"
          style={inputStyle}
        />

        <input
          type="text"
          name="author"
          value={book.author}
          onChange={handleChange}
          placeholder="Author"
          style={inputStyle}
        />

        <input
          type="text"
          name="category"
          value={book.category}
          onChange={handleChange}
          placeholder="Category"
          style={inputStyle}
        />

        <button
          onClick={handleUpdate}
          style={{
            width: "100%",
            padding: "12px",
            backgroundColor: "#198754",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Update Book
        </button>

        <button
          onClick={() => navigate("/viewbooks")}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "10px",
            backgroundColor: "#6c757d",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "5px",
  border: "1px solid gray",
  boxSizing: "border-box",
};

export default EditBook;
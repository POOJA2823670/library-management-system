import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ViewBooks() {
  const navigate = useNavigate();

  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/books");
      setBooks(res.data);
    } catch (err) {
      console.log(err);
      alert("Error Fetching Books");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this Book?")) {
      try {
        await axios.delete(`http://localhost:5000/deletebook/${id}`);

        alert("Book Deleted Successfully");

        fetchBooks();
      } catch (err) {
        console.log(err);
        alert("Error Deleting Book");
      }
    }
  };

  const filteredBooks = books.filter(
    (book) =>
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()) ||
      book.category.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        background: "#f5f5f5",
        minHeight: "100vh",
        padding: "30px",
      }}
    >
      {/* Header */}

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "25px",
        }}
      >
        <h2 style={{ color: "#0d6efd" }}>Libris Admin</h2>

        <button
          onClick={() => navigate("/")}
          style={{
            background: "#8B0000",
            color: "white",
            border: "none",
            padding: "10px 18px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>

      <div
        style={{
          background: "white",
          padding: "25px",
          borderRadius: "8px",
          boxShadow: "0 0 8px rgba(0,0,0,.2)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            marginBottom: "20px",
          }}
        >
          <h2>Manage Books</h2>

          <button
            onClick={() => navigate("/addbook")}
            style={{
              background: "#0d6efd",
              color: "white",
              border: "none",
              padding: "10px 18px",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            + Add New Books
          </button>
        </div>

        <input
          type="text"
          placeholder="Search Book..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            width: "250px",
            padding: "10px",
            marginBottom: "20px",
            borderRadius: "5px",
            border: "1px solid gray",
          }}
        />
                <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead
            style={{
              background: "#f1f1f1",
            }}
          >
            <tr>
              <th style={{ padding: "12px" }}>Book ID</th>
              <th style={{ padding: "12px" }}>Book Name</th>
              <th style={{ padding: "12px" }}>Author</th>
              <th style={{ padding: "12px" }}>Category</th>
              <th style={{ padding: "12px" }}>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredBooks.length > 0 ? (
              filteredBooks.map((book) => (
                <tr key={book._id}>
                  <td style={{ padding: "12px", textAlign: "center" }}>
                    {book.bookId}
                  </td>

                  <td style={{ padding: "12px", textAlign: "center" }}>
                    {book.title}
                  </td>

                  <td style={{ padding: "12px", textAlign: "center" }}>
                    {book.author}
                  </td>

                  <td style={{ padding: "12px", textAlign: "center" }}>
                    {book.category}
                  </td>

                  <td style={{ padding: "12px", textAlign: "center" }}>
                    <button
                      onClick={() => navigate(`/editbook/${book._id}`)}
                      style={{
                        background: "#0d6efd",
                        color: "white",
                        border: "none",
                        padding: "7px 12px",
                        borderRadius: "5px",
                        cursor: "pointer",
                        marginRight: "10px",
                      }}
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(book._id)}
                      style={{
                        background: "#dc3545",
                        color: "white",
                        border: "none",
                        padding: "7px 12px",
                        borderRadius: "5px",
                        cursor: "pointer",
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="5"
                  style={{
                    padding: "20px",
                    color: "red",
                    textAlign: "center",
                  }}
                >
                  No Books Found
                </td>
              </tr>
            )}
          </tbody>
        </table>

        <button
          onClick={() => navigate("/dashboard")}
          style={{
            marginTop: "20px",
            background: "#6c757d",
            color: "white",
            border: "none",
            padding: "10px 18px",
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

export default ViewBooks;
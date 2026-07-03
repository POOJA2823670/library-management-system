import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f5f5",
        padding: "30px",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <h2 style={{ color: "#0d6efd" }}>Libris Admin</h2>

        <div>
          <button
            onClick={() => navigate("/viewbooks")}
            style={{
              border: "none",
              background: "black",
              marginRight: "20px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Books
          </button>

          <button
  onClick={() => navigate("/members")}
  style={{
    border: "none",
    background: "black",
    marginRight: "20px",
    cursor: "pointer",
    fontWeight: "bold",
  }}
>
  Members
</button>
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
      </div>

      {/* Card */}
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "8px",
          boxShadow: "0 0 8px rgba(0,0,0,0.2)",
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

        <button
          onClick={() => navigate("/viewbooks")}
          style={{
            background: "#198754",
            color: "white",
            border: "none",
            padding: "10px 20px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          View Books
        </button>
        <button
  onClick={() => navigate("/reports")}
  style={{
    background: "#198754",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "5px",
    cursor: "pointer",
    marginLeft: "10px",
  }}
>
  📊 Reports
</button>
      </div>
    </div>
  );
}

export default Dashboard;
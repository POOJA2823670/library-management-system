import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./Login";
import Dashboard from "./Dashboard";
import AddBook from "./AddBook";
import ViewBooks from "./ViewBooks";
import EditBook from "./EditBook";
import Reports from "./Reports";
import Members from "./Members";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/addbook" element={<AddBook />} />
        <Route path="/viewbooks" element={<ViewBooks />} />
        <Route path="/editbook/:id" element={<EditBook />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/members" element={<Members />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
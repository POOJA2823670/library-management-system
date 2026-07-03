require("./db");

const express = require("express");
const cors = require("cors");
const Book = require("./models/Book");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Library Backend Running 📚");
});

app.post("/addbook", async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();

    res.json({
      message: "Book Added Successfully",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Error Adding Book",
      error: err.message,
    });
  }
});

app.get("/books", async (req, res) => {
  try {
    const books = await Book.find();

    res.json(books);
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Error Fetching Books",
      error: err.message,
    });
  }
});

app.put("/updatebook/:id", async (req, res) => {
  try {
    await Book.findByIdAndUpdate(req.params.id, req.body);

    res.json({
      message: "Book Updated Successfully",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Error Updating Book",
      error: err.message,
    });
  }
});

app.delete("/deletebook/:id", async (req, res) => {
  try {
    await Book.findByIdAndDelete(req.params.id);

    res.json({
      message: "Book Deleted Successfully",
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Error Deleting Book",
      error: err.message,
    });
  }
});

app.listen(5000, () => {
  console.log("Server Running on Port 5000");
});
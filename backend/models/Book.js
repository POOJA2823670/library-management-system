const mongoose = require("mongoose");

const BookSchema = new mongoose.Schema({
  bookId: String,
  title: String,
  author: String,
  category: String,
});

module.exports = mongoose.model("Book", BookSchema);
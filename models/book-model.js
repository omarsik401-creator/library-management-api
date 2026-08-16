const mongoose = require("mongoose");

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Book title is required"],
      trim: true,
      minlength: [2, "Book title must be at least 2 characters long"],
      maxlength: [150, "Book title cannot be more than 150 characters long"],
    },
    author: {
      type: String,
      required: [true, "Book author is required"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Book category is required"],
      trim: true,
      lowercase: true,
      enum: {
        values: [
          "fiction",
          "science",
          "technology",
          "history",
          "business",
          "education",
          "children",
          "other",
        ],
        message:
          "Category must be one of: fiction, science, technology, history, business, education, children, other",
      },
    },
    isbn: {
      type: String,
      required: [true, "Book ISBN is required"],
      unique: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: [1000, "Description cannot be more than 1000 characters long"],
    },
    publishedYear: {
      type: Number,
      min: [0, "Published year cannot be negative"],
    },
    pages: {
      type: Number,
      min: [1, "Pages must be greater than 0"],
    },
    language: {
      type: String,
      required: [true, "Book language is required"],
      trim: true,
    },
    available: {
      type: Boolean,
      default: true,
    },
    borrowedBy: {
      type: String,
      default: null,
      trim: true,
    },
    imageUrl: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Book = mongoose.model("Book", bookSchema);

module.exports = Book;

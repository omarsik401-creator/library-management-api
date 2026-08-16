const mongoose = require("mongoose");
const Book = require("../models/book-model");

const sendError = (res, statusCode, message, errors) => {
  const response = {
    status: "fail",
    message,
  };

  if (errors) {
    response.errors = errors;
  }

  return res.status(statusCode).json(response);
};

const isInvalidObjectId = (id) => !mongoose.Types.ObjectId.isValid(id);

const normalizeBookPayload = (payload) => {
  const normalizedPayload = { ...payload };

  if (typeof normalizedPayload.category === "string") {
    normalizedPayload.category = normalizedPayload.category.toLowerCase();
  }

  return normalizedPayload;
};

const handleControllerError = (error, res) => {
  if (error.name === "ValidationError") {
    const errors = Object.values(error.errors).map((item) => item.message);
    return sendError(res, 400, "Validation error", errors);
  }

  if (error.name === "CastError" && error.path === "_id") {
    return sendError(res, 400, "Invalid book ID");
  }

  if (error.name === "CastError") {
    return sendError(res, 400, `Invalid value for ${error.path}`);
  }

  if (error.code === 11000) {
    return sendError(res, 400, "A book with this ISBN already exists");
  }

  console.error(error);
  return res.status(500).json({
    status: "error",
    message: "Something went wrong on the server",
  });
};

const getAllBooks = async (req, res) => {
  try {
    const books = await Book.find();

    return res.status(200).json({
      status: "success",
      count: books.length,
      data: {
        books,
      },
    });
  } catch (error) {
    return handleControllerError(error, res);
  }
};

const getBookById = async (req, res) => {
  try {
    if (isInvalidObjectId(req.params.id)) {
      return sendError(res, 400, "Invalid book ID");
    }

    const book = await Book.findById(req.params.id);

    if (!book) {
      return sendError(res, 404, "Book not found");
    }

    return res.status(200).json({
      status: "success",
      data: {
        book,
      },
    });
  } catch (error) {
    return handleControllerError(error, res);
  }
};

const createBook = async (req, res) => {
  try {
    const book = await Book.create(normalizeBookPayload(req.body));

    return res.status(201).json({
      status: "success",
      data: {
        book,
      },
    });
  } catch (error) {
    return handleControllerError(error, res);
  }
};

const updateBook = async (req, res) => {
  try {
    if (isInvalidObjectId(req.params.id)) {
      return sendError(res, 400, "Invalid book ID");
    }

    const book = await Book.findByIdAndUpdate(
      req.params.id,
      normalizeBookPayload(req.body),
      {
        returnDocument: "after",
        runValidators: true,
      }
    );

    if (!book) {
      return sendError(res, 404, "Book not found");
    }

    return res.status(200).json({
      status: "success",
      data: {
        book,
      },
    });
  } catch (error) {
    return handleControllerError(error, res);
  }
};

const deleteBook = async (req, res) => {
  try {
    if (isInvalidObjectId(req.params.id)) {
      return sendError(res, 400, "Invalid book ID");
    }

    const book = await Book.findByIdAndDelete(req.params.id);

    if (!book) {
      return sendError(res, 404, "Book not found");
    }

    return res.status(200).json({
      status: "success",
      message: "Book deleted successfully",
      data: {
        book,
      },
    });
  } catch (error) {
    return handleControllerError(error, res);
  }
};

const borrowBook = async (req, res) => {
  try {
    if (isInvalidObjectId(req.params.id)) {
      return sendError(res, 400, "Invalid book ID");
    }

    const book = await Book.findById(req.params.id);

    if (!book) {
      return sendError(res, 404, "Book not found");
    }

    if (!book.available) {
      return sendError(res, 400, "Book is already borrowed");
    }

    const borrowedBy =
      typeof req.body.borrowedBy === "string" ? req.body.borrowedBy.trim() : "";

    if (!borrowedBy) {
      return sendError(res, 400, "borrowedBy is required");
    }

    book.available = false;
    book.borrowedBy = borrowedBy;

    await book.save();

    return res.status(200).json({
      status: "success",
      message: "Book borrowed successfully",
      data: {
        book,
      },
    });
  } catch (error) {
    return handleControllerError(error, res);
  }
};

const returnBook = async (req, res) => {
  try {
    if (isInvalidObjectId(req.params.id)) {
      return sendError(res, 400, "Invalid book ID");
    }

    const book = await Book.findById(req.params.id);

    if (!book) {
      return sendError(res, 404, "Book not found");
    }

    book.available = true;
    book.borrowedBy = null;

    await book.save();

    return res.status(200).json({
      status: "success",
      message: "Book returned successfully",
      data: {
        book,
      },
    });
  } catch (error) {
    return handleControllerError(error, res);
  }
};

module.exports = {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  borrowBook,
  returnBook,
};

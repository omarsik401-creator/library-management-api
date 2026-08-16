const express = require("express");

const {
  getAllBooks,
  getBookById,
  createBook,
  updateBook,
  deleteBook,
  borrowBook,
  returnBook,
} = require("../controllers/book-controllers");

const router = express.Router();

router.route("/").get(getAllBooks).post(createBook);

router.patch("/:id/borrow", borrowBook);
router.patch("/:id/return", returnBook);

router.route("/:id").get(getBookById).put(updateBook).delete(deleteBook);

module.exports = router;

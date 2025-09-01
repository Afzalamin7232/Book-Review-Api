const express=require("express");
const BookController=require("../controller/book.controller")
const authenticate=require("../middleware/auth.middleware")

const bookRouter=express.Router();

//Seach Book
bookRouter.get("/search",BookController.searchBook)

// Add new Book
bookRouter.post("/addbook",authenticate,BookController.addBook)
// Get all books with pagination and optional filters
bookRouter.get("/", BookController.getBooks);

// Get book details by ID (avg rating + reviews)
bookRouter.get("/:id", BookController.getBookDetails);

// Submit a review (one per user per book)
bookRouter.post("/:id/reviews", authenticate, BookController.addReview);

// Update your own review
bookRouter.put("/reviews/:id", authenticate, BookController.updateReview);

// Delete your own review
bookRouter.delete("/reviews/:id", authenticate, BookController.deleteReview);


module.exports=bookRouter;
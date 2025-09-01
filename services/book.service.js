const mongoose = require("mongoose");
const Book = require("../model/book.model")
const Review = require("../model/review.model")
class BookService {
    async addBookService(req, res) {
        try {
            const book = await Book.create(req.body);
            res.status(201).json(book);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }

    async getBooksService(req, res) {
        try {
            const { page = 1, limit = 10, author, genre } = req.query;
            const filter = {}
            if (author) filter.author = author;
            if (genre) filter.genre = genre;
            const books = await Book.find(filter).skip((page - 1) * limit).limit(Number(limit))

            const total = await Book.countDocuments(filter)

            return res.status(200).json({
                page: Number(page),
                limit: Number(limit),
                books,
                total

            })
        } catch (err) {
            console.log("Filter Error", err)
            res.status(400).json({ error: err.message });
        }
    }

    async getBookDetailService(req, res) {
        try {
            const bookId = req.params.id;
            //console.log(req.params.id)
            const { page = 1, limit = 10 } = req.query;
            const skip = (page - 1) * limit;
            console.log(page, limit)
            console.log(bookId);

            const book = await Book.findById(bookId);
            //console.log(book)
            if (!book) {
                res.status(404).json({ message: "Book not found" })
            }

            const ratingAgg = await Review.aggregate([

                {
                    $match: { book: new mongoose.Types.ObjectId(bookId) }
                },
                {
                    $group: {
                        _id: "$book",
                        averageRating: { $avg: "$rating" },
                        ratigCount: { $sum: 1 }
                    }
                }
            ])

            const averageRating = ratingAgg.length > 0 ? ratingAgg[0].averageRating : 0;
            const ratingsCount = ratingAgg.length > 0 ? ratingAgg[0].ratingsCount : 0;
            // Fetch paginated reviews for the book
            const reviews = await Review.find({ book: new mongoose.Types.ObjectId(bookId) })
                .populate('user', 'name')  // Populate the user data (assuming a User model exists)
                .sort({ createdAt: -1 })  // Sort by createdAt descending
                .skip(skip)
                .limit(limit);

            // Get total review count
            const totalReviews = await Review.countDocuments({ book: new mongoose.Types.ObjectId(bookId) });

            // Send the response
            res.json({
                book: {
                    id: book._id,
                    title: book.title,
                    author: book.author,
                    genre: book.genre,
                    average_rating: averageRating,
                    ratingsCount: ratingsCount
                },
                reviews: {
                    page,
                    limit,
                    total_reviews: totalReviews,
                    reviews_list: reviews
                }
            });
        } catch (err) {
            console.log(err);

        }
    }

    async submitReview(req, res) {
        try {
            const bookId = req.params.id;
            const userId = req.user.userId
            console.log(bookId, userId);

            const { rating, comment } = req.body;

            if (!rating || rating < 0 || rating > 5) {
                res.status(400).json({ message: "Rating must between 1 to 5" })
            }
            const book = await Book.findById(bookId);
            if (!book) {
                res.status(404).json({ message: "Book not found" })
            }

            const existingReview = await Review.findOne({ user: userId, book: bookId })
            console.log(existingReview);
            if (existingReview) {
                res.status(404).json({ message: "You have alreadt Reviews this book." })
            }

            const newReview = await new Review({
                user: userId,
                book: bookId,
                comment: comment,
                rating: rating
            })
            await newReview.save();

            return res.status(201).json({
                message: "Rating and comment added",
                comment,
                rating
            })
        } catch (err) {
            console.log(err)
        }
    }

    async updateReviewService(req, res) {
        try {
            const reviewId = req.params.id;
            const userId = req.user.userId;
            //console.log(reviewId,userId)
            console.log(req.body)
            const { rating, comment } = req.body;
            console.log(req.body)
            console.log(reviewId, userId, rating, comment)
            // ✅ Validate rating if provided
            if (rating && (rating < 1 || rating > 5)) {
                return res.status(400).json({ message: 'Rating must be between 1 and 5.' });
            }

            // ✅ Find the review
            const review = await Review.findById(reviewId);
            if (!review) {
                return res.status(404).json({ message: 'Review not found.' });
            }

            // ✅ Check if current user owns the review
            if (review.user.toString() !== userId.toString()) {
                return res.status(403).json({ message: 'You can only update your own review.' });
            }

            // ✅ Update fields if provided
            if (rating !== undefined) review.rating = rating;
            if (comment !== undefined) review.comment = comment;

            await review.save();

            res.status(200).json({ message: 'Review updated successfully.', review });
        } catch (err) {
            console.error('Error updating review:', err);
            res.status(500).json({ message: 'Internal server error.' });
        }
    }

    async deleteReviewService(req, res) {
        try {
            const reviewId = req.params.id;
            const userId = req.user.userId;

            const review = await Review.findById(reviewId);

            if (!review) {
                return res.status(404).json({ message: 'Review not found.' });
            }

            // ✅ Ensure the review belongs to the current user
            if (review.user.toString() !== userId.toString()) {
                return res.status(403).json({ message: 'You can only delete your own review.' });
            }

            await review.deleteOne();

            res.status(200).json({ message: 'Review deleted successfully.' });
        } catch (error) {
            console.error('Error deleting review:', error);
            res.status(500).json({ message: 'Internal server error.' });
        }
    }
    async searchBookService(req, res) {
        try {
            const { q, page = 1, limit = 10 } = req.query;
            console.log(q)
            console.log(q,page,limit)
            if (!q) {
                return res.status(400).json({ message: 'Search query (q) is required.' });
            }

            const searchTerm = q.trim();
            const skip = (page - 1) * limit;

            const query = {
                $or: [
                    { title: { $regex: searchTerm, $options: 'i' } },
                    { author: { $regex: searchTerm, $options: 'i' } }
                ]
            };

            const books = await Book.find(query)
                .skip(skip)
                .limit(parseInt(limit));

            const total = await Book.countDocuments(query);

            res.status(200).json({
                page: parseInt(page),
                limit: parseInt(limit),
                total_results: total,
                results: books
            });
        } catch (error) {
            console.error('Error searching books:', error);
            res.status(500).json({ message: 'Internal server error.' });
        }
    }
}

module.exports = new BookService(); 
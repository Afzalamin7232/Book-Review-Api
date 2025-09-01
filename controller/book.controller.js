const BookService = require("../services/book.service")

class BookController {
    async addBook(req, res) {
        try {
            await BookService.addBookService(req,res)
        } catch (err) {
            console.error("AddBook Controller Error:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    }
    async getBooks(req,res){
        try{
            await BookService.getBooksService(req,res)
        }catch(err){
            console.log("Filter Book Error" ,err)
            res.status(500).json({message:"Internal Server Error"})
        } 
    }
    async getBookDetails(req,res){
        try{
            await BookService.getBookDetailService(req,res)
        }catch(err){
            console.log("Filter Book Error" ,err)
            res.status(500).json({message:"Internal Server Error"})
        }
    }

    async addReview(req,res){
        try{
            await BookService.submitReview(req,res)
        }catch(err){
            console.log("Adding Review Error" ,err)
            res.status(500).json({message:"Internal Server Error"})
        }
    }

    async updateReview(req,res){
        try{
            await BookService.updateReviewService(req,res)
        }catch(err){
            console.log("Error while updating Review" ,err)
            res.status(500).json({message:"Internal Server Error"})
        }
    }

    async deleteReview(req,res){
        try{
            await BookService.deleteReviewService(req,res)
        }catch(err){
            console.log("Error while deleting Review" ,err)
            res.status(500).json({message:"Internal Server Error"})
        }
    }

    async searchBook(req,res){
        try{
            console.log("searchBook Controller-------------")
            await BookService.searchBookService(req,res)
        }catch(err){
            console.log("Error while fetching Books" ,err)
            res.status(500).json({message:"Internal Server Error"})
        }
    }
}

module.exports = new BookController();
const express=require("express")
const authRouter=require("./routes/auth.routes");
const bookRouter = require("./routes/book.routes");

const router=express();

router.use("/auth",authRouter)
router.use("/books",bookRouter)

module.exports=router;
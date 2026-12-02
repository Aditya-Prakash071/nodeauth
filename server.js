import app from "./src/app.js";
import dotenv from "dotenv";
import connectDB from "./src/db/db.js";

dotenv.config();

connectDB();





app.listen(8080,()=>{
    console.log("Server is running on port 8080")
})



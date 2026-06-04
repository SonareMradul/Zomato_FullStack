// server start
import "dotenv/config"; // here require is better then import
import app from './src/app.js';
import connectDB from './src/db/db.js';
connectDB();
app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
})
// create server
import express from 'express';
import cookieParser from "cookie-parser"; // it is a middleware
import authRoutes from './routes/auth.routes.js';
import foodRoutes from './routes/food.routes.js';
const app = express();
app.use(cookieParser());
app.use(express.json());// middleware  (req.body me data leke aata hai, jo express by default nhi krta)
// dummy route
app.get("/",(req,res) =>{
    res.send("Hello World");
})
app.use('/api/auth', authRoutes);
app.use('/api/food', foodRoutes)
export default app;
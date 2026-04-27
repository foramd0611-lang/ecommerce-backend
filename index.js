import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import { connectDB } from './connection.js';
import userRouter from './routes/user.routes.js';
import shopRouter from './routes/shop.routes.js';

const app = express();
const PORT = process.env.PORT || 4000;

if (process.env.MONGODB_URL) {
    connectDB(process.env.MONGODB_URL).then(() => console.log("Database connected"));
}

app.use(cors({
    origin: process.env.CLIENT_URL || true,
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
    res.send("hello world");
});

app.use("/users", userRouter);
app.use('/shop', shopRouter);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
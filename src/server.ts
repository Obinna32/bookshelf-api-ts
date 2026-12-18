import 'dotenv/config';
import express from "express";
import { env } from './config/env';
import { connectDB } from "./config/db";
import bookRoutes from "./routes/bookRoutes";

const app = express();

const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.json({ message: "Bookshelf API is running"});
});

app.use("/api/books", bookRoutes);

async function start(): Promise<void>{
    await connectDB(env.MONGODB_URI);
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

start().catch((err: unknown) => {
    console.error("Failed to start:", err);
    process.exit(1);
});
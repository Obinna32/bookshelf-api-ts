import express from "express";
import bookRoutes from "./routes/bookRoutes";

const app = express();

const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.use("/api/books", bookRoutes);

app.get("/", (req, res) => {
    res.json({ message: "Bookshelf API is running"});
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
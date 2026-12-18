import type { Request, Response } from "express";
import { books } from "../data/books";

// GET /api/books
export function getBooks(req: Request, res: Response): void {
    res.json(books);
}

//GET /api/books/:id
//Request<{ id: string }> tells TypeScript: "req.params has an id, and it's a string"
export function getBookById(req: Request<{id: string}>, res: Response): void {
    const book = books.find((b) => b.id === req.params.id);

    if (!book){
        res.status(404).json({ message: "Book not found"});
        return;
    }

    res.json(book);
}
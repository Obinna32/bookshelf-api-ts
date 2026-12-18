import type { Request, Response } from "express";
import { isValidObjectId  } from "mongoose";
import { BookModel } from "../models/Book";

// GET /api/books
export async function getBooks(req: Request, res: Response): Promise<void> {
    const books = await BookModel.find().sort('-createdAt')
    res.json(books);
}

//GET /api/books/:id
//Request<{ id: string }> tells TypeScript: "req.params has an id, and it's a string"
export async function getBookById(req: Request<{id: string}>, res: Response): Promise<void> {
    if (!isValidObjectId(req.params.id)){
        res.status(400).json({ message: "Invalid book id"});
        return;
    }

    const book = await BookModel.findById(req.params.id);

    if (!book){
        res.status(404).json({ message: "Book not found"});
        return;
    }

    res.json(book);
}
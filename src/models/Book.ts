import { Schema, model } from "mongoose";
import { BOOK_STATUSES, type Book } from "../types/book";

const bookSchema = new Schema<Book>({
    title: {type: String, required: true, trim: true},
    author: { type: String, required: true, trim: true },
    pages: {type: Number, required: true, min: 1},
    status: { type: String, enum: [...BOOK_STATUSES], default: "wishlist"},
    rating: { type: Number, min: 1, max: 5},
},
{ timestamps: true});

export const BookModel = model<Book>("Book", bookSchema);
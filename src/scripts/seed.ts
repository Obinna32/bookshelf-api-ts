import mongoose from "mongoose";
import { env } from "../config/env";
import { BookModel } from "../models/Book";
import type { Book } from "../types/book";

const books: Book[] = [
    { title: 'Things Fall Apart', author: 'Chinua Achebe', pages: 209, status: 'finished', rating: 5 },
    { title: 'Half of a Yellow Sun', author: 'Chimamanda Ngozi Adichie', pages: 433, status: 'reading' },
    { title: 'Clean Code', author: 'Robert C. Martin', pages: 464, status: 'wishlist' },
];

async function seed(): Promise<void>{
    await mongoose.connect(env.MONGODB_URI);
    await BookModel.deleteMany({});
    await BookModel.insertMany(books);
    console.log(`Seeded ${books.length} books`);
    await mongoose.disconnect();
}

seed().catch((err: unknown) => {
    console.error(err);
    process.exit(1);
});
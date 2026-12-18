export const BOOK_STATUSES = ["wishlist", "reading", "finished"] as const;

export type BookStatus = (typeof BOOK_STATUSES)[number];

export interface Book {
    title: string;
    author: string
    pages: number;
    status: BookStatus;
    rating?: number;
}
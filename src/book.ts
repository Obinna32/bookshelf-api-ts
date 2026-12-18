type BookStatus = "wishlist" | "reading" | "finished";

interface Book {
    title: string;
    author: string;
    pages: number;
    status: BookStatus;
    rating?: number;
}


const books: Book[] = [
    {title: "Things Fall Apart", author: "Chinua Achebe", pages: 209, status: "finished", rating: 5},
    {title: "Half of a Yellow Sun", author: "Chimamanda Ngozi Adichie", pages: 433, status: "reading"},
    {title: "Clean Code", author: "Robert C. Martin", pages: 464, status: "wishlist",},
];

function getByStatus(list: Book[], status: BookStatus): Book[] {
    return list.filter((book) => book.status === status);
}

function formatRating(book: Book): string {

    if (book.rating === undefined){
        return `${book.title}: not rated yet`;
    }
    return `${book.title}: ${book.rating?.toFixed(1)} stars`
}

console.log(getByStatus(books, "reading"));

console.log(formatRating(books[0]));
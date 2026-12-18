let bookTitle: string = "Things Fall Apart";
let pages: number = 209;
let isFinished: boolean = false;

function describeBook(title: string, pageCount: number): string {
    return `${title} has ${pageCount} pages. Finished: ${isFinished}`;
}

console.log(describeBook(bookTitle, pages));
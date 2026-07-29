/**
 * 
 * The school library is building a digital catalog to help students search for books. 
 * Every book must store its ISBN number, title, author's name, total number of pages, 
 * book category, and whether the book is currently available for borrowing.
 * 
 * Task:
 * 1. Define a proper type for the book information.
 * 2. Implement a type that you defined on 3 books data.
 * 
 * display the book data using console.log.
 */

let number: number;
let title: string;
let author: string;
let total: number;

const book1= {
    number:978-602-1234011,
    title:"Hollow",
    author:"Ilham daniswara",
    total:333
}

const book2= {
    number:978-602-1234567,
    title:"True Love",
    author:"Sakti Zaman",
    total:453
}

const book3= {
    number:978-602-9872456,
    title:"Telekinetic",
    author:"Gavrila Rafif",
    total:387
}
console.log("book 1: "+book1 );
console.log("book 2: "+book2);
console.log("book 3: "+book3);
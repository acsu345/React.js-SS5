"use strict";
class Book {
    constructor(title, author) {
        this.title = title;
        this.author = author;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    listBook() {
        console.log("Danh sach sach trong thu vien:");
        for (let i = 0; i < this.books.length; i++) {
            console.log(`${i + 1}. ${this.books[i].getTitle()} - ${this.books[i].getAuthor()}`);
        }
    }
}
const book1 = new Book("Tôi thấy hoa vàng trên cỏ xanh", "Nguyễn Nhật Ánh ");
const book2 = new Book("Sans famille", "Hector Mallot");
const library = new Library();
library.addBook(book1);
library.addBook(book2);
library.listBook();

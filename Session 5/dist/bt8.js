"use strict";
class Book2 {
    constructor(title, author, id) {
        this.title = title;
        this.author = author;
        this.id = id;
    }
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    setTitle(newTitle) {
        this.title = newTitle;
    }
    setAuthor(newAuthor) {
        this.author = newAuthor;
    }
}
class Library2 {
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
    searchBookByTitle(title) {
        for (let i = 0; i < this.books.length; i++) {
            if (this.books[i].getTitle().toLowerCase().includes(title.toLowerCase())) {
                console.log(`title: ${this.books[i].getTitle()}, author: ${this.books[i].getAuthor()}`);
            }
        }
    }
}
const book5 = new Book2("1", "Tôi thấy hoa vàng trên cỏ xanh", "Nguyễn Nhật Ánh ");
const book6 = new Book2("2", "Sans famille", "Hector Mallot");
const library2 = new Library2();
library2.addBook(book5);
library2.addBook(book6);
library2.searchBookByTitle("Tôi");
library2.searchBookByTitle("Sans");
library2.listBook();

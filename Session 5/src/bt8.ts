class Book2{
    private title: string
    private author: string
    private id: string
    constructor(title: string, author : string, id: string){
        this.title = title
        this.author = author
        this.id = id        
    }
    getId(): string {
        return this.id;
    }
    getTitle(): string {
        return this.title;
    }
    getAuthor(): string {
        return this.author;
    }
    setTitle(newTitle: string): void {
        this.title = newTitle;
    }
    setAuthor(newAuthor: string): void {
        this.author = newAuthor;
    }
}

class Library2{
    private books: Book2[] = [];
    public addBook(book:Book2): void{
        this.books.push(book);
    }
    public listBook():void{
        console.log("Danh sach sach trong thu vien:")
        for(let i = 0; i< this.books.length; i++){
            console.log(`${i+1}. ${this.books[i].getTitle()} - ${this.books[i].getAuthor()}`)

        }
    }
    searchBookByTitle(title: string): void {
    for (let i = 0; i < this.books.length; i++) {
        if (this.books[i].getTitle().toLowerCase().includes(title.toLowerCase())) {
            console.log(`title: ${this.books[i].getTitle()}, author: ${this.books[i].getAuthor()}`);
        }
    }
}
}
const book5 = new Book2("1","Tôi thấy hoa vàng trên cỏ xanh", "Nguyễn Nhật Ánh ");
const book6 = new Book2("2","Sans famille", "Hector Mallot");
const library2 = new Library2();
library2.addBook(book5);
library2.addBook(book6);
library2.searchBookByTitle("Tôi")
library2.searchBookByTitle("Sans")
library2.listBook();
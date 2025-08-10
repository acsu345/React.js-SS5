class Book{
    private title: string
    private author: string
    constructor(title: string, author : string){
        this.title = title
        this.author = author        
    }
    public getTitle(): string{
        return this.title
    }
    public getAuthor(): string{
        return this.author
    }
}

class Library{
    private books: Book[] = [];
    public addBook(book:Book): void{
        this.books.push(book);
    }
    public listBook():void{
        console.log("Danh sach sach trong thu vien:")
        for(let i = 0; i< this.books.length; i++){
            console.log(`${i+1}. ${this.books[i].getTitle()} - ${this.books[i].getAuthor()}`)

        }
    }
}
const book1 = new Book("Tôi thấy hoa vàng trên cỏ xanh", "Nguyễn Nhật Ánh ");
const book2 = new Book("Sans famille", "Hector Mallot");
const library = new Library();
library.addBook(book1);
library.addBook(book2);
library.listBook();
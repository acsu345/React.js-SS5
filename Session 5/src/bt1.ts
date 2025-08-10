class Vehicle{
    name : string;
    year : number;
    company : string;
    constructor(name: string , year: number, company : string){
        this.name = name;
        this.year = year;
        this.company = company;
    }
    displayInfo(): void{
        console.log(`Tên: ${this.name}`, `Năm sản xuất: ${this.year}`, `Hãng xe: ${this.company}`)
    }
}
const car = new Vehicle("VF3", 2023, "Vinfast");
car.displayInfo();

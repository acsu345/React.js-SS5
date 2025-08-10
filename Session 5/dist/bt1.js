"use strict";
class Vehicle {
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    displayInfo() {
        console.log(`Tên: ${this.name}`, `Năm sản xuất: ${this.year}`, `Hãng xe: ${this.company}`);
    }
}
const car = new Vehicle("VF3", 2023, "Vinfast");
car.displayInfo();

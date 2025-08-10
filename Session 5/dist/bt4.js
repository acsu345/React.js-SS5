"use strict";
class Vehicle1 {
    constructor(id, name, year, company) {
        this.id = id;
        this.name = name;
        this.year = year;
        this.company = company;
    }
    getYear() {
        return this.year;
    }
    getCompany() {
        return this.company;
    }
}
const v1 = new Vehicle1(1, "Toyota Camry", 2020, "Toyota Motor Corporation");
console.log("ID:", v1.id);
console.log("Name:", v1.name);
console.log("Year:", v1.getYear());
console.log("Company:", v1.getCompany());

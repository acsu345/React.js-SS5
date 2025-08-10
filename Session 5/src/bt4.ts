class Vehicle1 {
  public name: string;
  protected year: number;
  private company: string;
  public readonly id: number;

  constructor(id: number, name: string, year: number, company: string) {
    this.id = id;
    this.name = name;
    this.year = year;
    this.company = company;
  }

  public getYear(): number {
    return this.year;
  }

  public getCompany(): string {
    return this.company;
  }
}
const v1 = new Vehicle1(1, "Toyota Camry", 2020, "Toyota Motor Corporation");
console.log("ID:", v1.id);
console.log("Name:", v1.name);
console.log("Year:", v1.getYear());
console.log("Company:", v1.getCompany());
class Animal {
    private name : string;
    protected age : number;
    public species :string;

    constructor(name : string,age : number,species :string){
        this.name = name;
        this.age = age;
        this.species = species;
    }
    
    get getName():string{
        return this.name
    }
    set setName(newName: string){
        this.name = newName;
    }
    get getAge():number{
        return this.age;
    }
    set setAge(newAge: number){
        this.age = newAge
    }
    speak():void{
        console.log("Animal sound");   
    }
    
}
    class Dog extends Animal{
        public breed :string;
    constructor(name : string,age : number,species :string, breed: string){
        super(name, age, species);
        this.breed = breed;
    }
    speek(){
        console.log("Gau gau");
    }
}
    class cat extends Animal{
        public breed :string;
    constructor(name : string,age : number,species :string, breed: string){
        super(name, age, species);
        this.breed = breed;
    }
    speek(){
        console.log("meo meo");
    }
}
class rabbit extends Animal{
        public breed :string;
    constructor(name : string,age : number,species :string, breed: string){
        super(name, age, species);
        this.breed = breed;
    }
    speek(){
        console.log("chit chit");
    }
}
// trien khai
const dog1 = new Dog("Rick", 20, "Dog", "Husky");
dog1.setName="LU LU";
const cat1 = new cat("Chấu đọ", 8, "Cat", "Mèo Mướp")
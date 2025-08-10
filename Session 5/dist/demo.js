"use strict";
class Animal {
    constructor(name, age, species) {
        this.name = name;
        this.age = age;
        this.species = species;
    }
    get getName() {
        return this.name;
    }
    set setName(newName) {
        this.name = newName;
    }
    get getAge() {
        return this.age;
    }
    set setAge(newAge) {
        this.age = newAge;
    }
    speak() {
        console.log("Animal sound");
    }
}
class Dog extends Animal {
    constructor(name, age, species, breed) {
        super(name, age, species);
        this.breed = breed;
    }
    speek() {
        console.log("Gau gau");
    }
}
class cat extends Animal {
    constructor(name, age, species, breed) {
        super(name, age, species);
        this.breed = breed;
    }
    speek() {
        console.log("meo meo");
    }
}
class rabbit extends Animal {
    constructor(name, age, species, breed) {
        super(name, age, species);
        this.breed = breed;
    }
    speek() {
        console.log("chit chit");
    }
}
// trien khai
const dog1 = new Dog("Rick", 20, "Dog", "Husky");
dog1.setName = "LU LU";
const cat1 = new cat("Chấu đọ", 8, "Cat", "Mèo Mướp");

console.log("EXECUTED");
// Compiled Language: Java, GoLang, C, C++, C#, Rust   ==>  Compiling then Running
// toliq mashina tiliga ogiriladi va keyin run boladi.

// Interpreted Language: NodeJS, Pyhton, PHP, Ruby     ==>  Running
// compiling majvud emas, togridan togri run boladi. 

let box: string = "hello";
// box = 100;      ERROR: cannot accept numbers

const counter: number = 100;

let stage: number | string = "hello";
stage = 100;

const pending: boolean = true;

// interface
interface Person1 {
    name: string,
    age: number,
    nation: string
}

const person1: Person1 = {
    name: "Martin",
    age: 30,
    nation: "Australian"
}
console.log(person1);

let skills: (number | string)[];
skills = ['Problem Solving', 'Software Design', 'Programming', 100];
console.log(skills);

class Person2 {
    age: number;
    firstName: string;
    lastName: string;

    constructor(age: number, firstName: string, lastName: string) {
        this.age = age;
        this.firstName = firstName;
        this.lastName = lastName;
    }
}

const person2 = new Person2(30, 'Martin', 'Robertson');
console.log(person2);



import moment from "moment";

const currentTime = moment().format("YYYY MM DD");
console.log(currentTime);

const person: string = "Martin";
const count: number = 100;
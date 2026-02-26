export class Person {
    public firstName: string;
    public lastName: string;
    public address: string;

    constructor(firstName: string, lastName: string, address: string = 'No address'){
        this.firstName = firstName;
        this.lastName = lastName;
        this.address = address;
    }
}

// export class Hero extends Person {
//     public alterEgo: string;
//     public age: number;
//     public realName: string;

//     constructor(name: string, 
//                 address: string = 'No address', 
//                 alterEgo: string, 
//                 age: number, 
//                 realName: string){
//         super(name, address);
//         this.alterEgo   = alterEgo;
//         this.age        = age;
//         this.realName   = realName;
//     }
// }

export class Hero {
    public person: Person;
    public alterEgo: string;
    public age: number;
    public realName: string;

    constructor(person: Person,
                alterEgo: string,
                age: number, 
                realName: string){
        //super(name, address);
        this.person     = person;
        this.alterEgo   = alterEgo;
        this.age        = age;
        this.realName   = realName;
    }
}


const person = new Person('Tony', 'Stark','New York');
const ironMan = new Hero(person,'Ironman',45,'Doctor Chapatin');

console.log(ironMan);
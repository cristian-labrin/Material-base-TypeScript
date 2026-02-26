// function classDecorator<>(constructor: any){
//     return class extends constructor{
//         newProperty = 'New Property';
//         hello       = 'overrride';
//     }
// }

//@classDecorator
export class SuperClass {
    public myProperty: string = '123';

    print (){
        console.log('Hola Mundo');
    }
}

console.log(SuperClass);

const myclass = new SuperClass();
console.log(myclass);
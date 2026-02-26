export interface Passenger {
    name: string;
    children? : string[];
}

const passenger1: Passenger = {
    name: 'Cristian'
}

const passenger2: Passenger = {
    name: 'Camila',
    children: ['Magdalena','Isabel']
}

const printChildren = (passenger: Passenger) => {
    //const howManyChildren = passenger.children?.length //si no recibe el dato queda Undefinided
    //const howManyChildren = passenger.children!.length; //Siempre recibe el valor
    const howManyChildren = passenger.children?.length || 0; //si no lo recibe, cambiar a cero
    const namePassenger = passenger.name;

    console.log('El pasajero ', namePassenger, ' tiene ' ,howManyChildren, ' hijo(s).');
}

printChildren(passenger1);
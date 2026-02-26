function addNumbers(a: number, b: number) : number {
    return a + b;
}

const addNumbersArrow = (a: number, b : number) : string => {
    return `${a + b}`;
}

function multiply(firstNumber : number, secondNumber? : number, base : number = 2){
    return firstNumber * base;
}

//const result : number = addNumbers(1, 2);
//const result2 : string = addNumbersArrow(1, 2);
//const resultMultiply : number = multiply(5);

//console.log({result, result2, resultMultiply});

interface Character {
    name : string;
    hp : number;
    showHp: () => void;
}

const healCharacter = (character : Character, amount : number) => {
    if((character.hp + amount) > 100){
        console.log(`El puntaje máximo de vida es de 100 puntos.`);
    }
    else{
        character.hp += amount;
    }
}

const strider : Character = {
    name : 'Strider',
    hp: 50,
    showHp() {
        console.log(`Puntos de vida: ${this.hp}`);
    }
}

strider.showHp();

healCharacter(strider, 10);

strider.showHp();

healCharacter(strider, 30);

strider.showHp();

healCharacter(strider, 10);

strider.showHp();

healCharacter(strider, 1);

strider.showHp();
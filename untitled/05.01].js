function Dog(name) {

    this.name = name;

}



const myDog = new Dog('Burek');

const myObject = {};

const myString = 'Hello';

const myNumber = 42;
/*
1. `myDog.constructor`
    `Dog` – bo utworzony przez `new Dog`.
2. `myObject.constructor`
    `Object` – bo `{}` to instancja `Object`.

3. `myString.constructor`
    `String` – prymityw ma obiekt‑opakowanie.

4. Porównania
- `myDog.constructor === Dog` → true
- `myObject.constructor === Object` → true
- `myString.constructor === String` → true
- `myNumber.constructor === Number` → true
5. Lepsza składnia
    `const a = 'tekst';` – prostszy, wydajniejszy prymityw.

 */
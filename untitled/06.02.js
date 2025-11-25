
const product = {
    name: 'Laptop',
    price: 2999,
    category: 'Elektronika',

    displayInfo() {
        console.log(`Produkt: ${this.name}`);
        console.log(`Cena: ${this.price} zł`);
        console.log(`Kategoria: ${this.category}`);
        console.log('-------------------');
    }
};
const book = {
    name: 'Wiedźmin',
    price: 49,
    category: 'Książka',
    author: 'Andrzej Sapkowski'
};
const shirt = {
    name: 'Koszulka Nike',
    price: 129,
    category: 'Odzież',
    size: 'L'
};
const phone = {
    name: 'iPhone 14',
    price: 4999,
    category: 'Elektronika',
    brand: 'Apple'
};
console.log("=== Wyświetlanie informacji o produktach ===");
product.displayInfo.call(book);
product.displayInfo.call(shirt);
product.displayInfo.call(phone);
function comparePrice(otherProduct) {
    if (this.price > otherProduct.price) {
        console.log(`${this.name} jest droższy niż ${otherProduct.name}.`);
    } else if (this.price < otherProduct.price) {
        console.log(`${otherProduct.name} jest droższy niż ${this.name}.`);
    } else {
        console.log(`${this.name} i ${otherProduct.name} mają tę samą cenę.`);
    }
}
console.log("=== Porównania cen ===");
comparePrice.call(book, shirt);
comparePrice.call(phone, book);
comparePrice.call(shirt, phone);      

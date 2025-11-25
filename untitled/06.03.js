function Character(name, health) {
    this.name = name;
    this.health = health;
}
Character.prototype.introduce = function() {
    console.log(`Jestem ${this.name}, mam ${this.health} HP`);
};

function Warrior(name, health, weapon) {
    Character.call(this, name, health);
    this.weapon = weapon;
}
Warrior.prototype = Object.create(Character.prototype);
Warrior.prototype.constructor = Warrior;

Warrior.prototype.attack = function() {
    console.log(`${this.name} atakuje używając ${this.weapon}!`);
};

function Mage(name, health, spell) {
    Character.call(this, name, health);
    this.spell = spell;
}
Mage.prototype = Object.create(Character.prototype);
Mage.prototype.constructor = Mage;

Mage.prototype.castSpell = function() {
    console.log(`${this.name} rzuca czar: ${this.spell}!`);
};

function Paladin(name, health, weapon, spell) {
    Warrior.call(this, name, health, weapon);
    Mage.call(this, name, health, spell);
}

Paladin.prototype = Object.create(Character.prototype);
Paladin.prototype.constructor = Paladin;

Paladin.prototype.attack = Warrior.prototype.attack;
Paladin.prototype.castSpell = Mage.prototype.castSpell;

function healCharacter(character, amount) {
    character.health += amount;
    console.log(`${character.name} został uzdrowiony o ${amount} HP. Aktualne HP: ${character.health}`);

    Character.prototype.introduce.call(character);
}

function battleSimulation(char1, char2) {
    console.log(`\n=== Symulacja walki: ${char1.name} vs ${char2.name} ===`);

    // Funkcja pomocnicza do ataku
    function performAction(attacker, defender) {
        if (attacker.attack) attacker.attack();
        else if (attacker.castSpell) attacker.castSpell();
        else console.log(`${attacker.name} nic nie robi...`);

        defender.health -= 20;
        console.log(`${defender.name} traci 20 HP (pozostało: ${defender.health})`);
    }

    let turn = 1;
    while (char1.health > 0 && char2.health > 0) {
        console.log(`\n--- Tura ${turn} ---`);
        performAction(char1, char2);
        if (char2.health <= 0) break;

        performAction(char2, char1);
        turn++;
    }

    const winner = char1.health > 0 ? char1 : char2;
    console.log(`\n🏆 Zwycięzca: ${winner.name}!`);
}


const warrior = new Warrior("Ragnar", 100, "Topór");
const mage = new Mage("Merlin", 90, "Kula ognia");
const paladin = new Paladin("Uther", 120, "Młot Światła", "Boska Aura");

console.log("\n=== Introdukcje ===");
warrior.introduce();
mage.introduce();
paladin.introduce();

console.log("\n=== Uzdrowienia ===");
healCharacter(warrior, 30);
healCharacter(mage, 50);
healCharacter(paladin, 20);

battleSimulation(warrior, mage);

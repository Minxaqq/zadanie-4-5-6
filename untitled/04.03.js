
const bankAccount = {
    accountNumber: '1234567890',
    balance: 1000,
    owner: 'Anna Nowak',
    transactions: [],
    deposit(amount) {
        this.balance += amount;
        this.transactions.push({
            type: 'deposit',
            amount: amount,
            date: new Date()
        });
    },
    withdraw(amount) {
        if (amount > this.balance) {
            console.log("Brak wystarczających środków na koncie!");
            return false;
        }
        this.balance -= amount;
        this.transactions.push({
            type: 'withdraw',
            amount: amount,
            date: new Date()
        });

        return true;
    },
    getBalance() {
        return this.balance;
    },
    getTransactionHistory() {
        console.log("Historia transakcji:");
        this.transactions.forEach((t, i) => {
            console.log(
                `${i + 1}. ${t.type.toUpperCase()} | kwota: ${t.amount} | data: ${t.date}`
            );
        });
    }
};


//  TESTY

// 1. Wpłać 500
bankAccount.deposit(500);

// 2. Wypłać 200
bankAccount.withdraw(200);

// 3. Wypłać 2000 (nie powinno się udać)
bankAccount.withdraw(2000);

// 4. Wyświetl saldo
console.log("Aktualne saldo:", bankAccount.getBalance());

// 5. Wyświetl historię transakcji
bankAccount.getTransactionHistory();

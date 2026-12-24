class BankAccout {
    #balance = 1000;

    deposit(amount) {
        this.#balance += amount;
    }

    showBalance() {
        console.log("Account balance is -> " + this.#balance);
    }
}

const account = new BankAccout();

//Below is not possible because it is private variable 
//console.log(account.balance);
account.showBalance();
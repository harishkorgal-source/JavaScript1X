class BankAccout {
    balance = 1000;

    deposit(amount) {
        this.balance += amount;
    }

    showBalance() {
        console.log("Account balance is -> " + this.balance);
    }
}

const account = new BankAccout();
account.showBalance();
//this is allowing to access directly 
console.log(account.balance);

account.deposit(800);
account.showBalance();
//this is allowing to access directly 
console.log(account.balance);
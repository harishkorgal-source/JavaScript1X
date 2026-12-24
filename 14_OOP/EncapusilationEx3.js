class AccountSetting {
    #atmPin = 12345;

    //Getter
    getAtmPin() {
        console.log("Atm pin is -> " + this.#atmPin);
    }

    //Setter / Updated pin
    setAtmPin(pin) {
        this.#atmPin = pin;
    }
}

const account = new AccountSetting();
account.getAtmPin();

//update atm pin 
account.setAtmPin(78901);
account.getAtmPin();
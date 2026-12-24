class Payment {
    pay() {
        throw new Error("Method must be implemented...");
    }
}

class CreditCard extends Payment {
    pay() {
        console.log("Payment using CC")
    }
}

class UPI extends Payment {
    pay() {
        console.log("Payment using UPI")
    }
}

const payment = new UPI();
payment.pay();
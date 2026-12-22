// Q - 2
class BankAccount{
    constructor(acc_no, holder_name, balance){
    this.acc_no = acc_no;
    this.holder_name = holder_name;
    this.balance = balance
    }

    account_show = function(){
        console.log("Account number:" ,this.acc_no);
        console.log("Account name: ", this.holder_name );
        console.log("Current Account Balance: ", this.balance )
    }

    account_deposit = function(amount){
        this.balance += amount;
        console.log("amount deposited: " + amount)
    }

    account_withdraw = function(amount){
        if(this.balance >= amount){
            this.balance -= amount;
            console.log("Amount - ", amount, " withdrawn successfully")
            console.log("current Account Balance: " + this.balance );
    
        } else {
            console.log("Insufficient Balance")
        }
    }
}

console.log("------------------------------- WELCOME TO STATE UNION BANK OF INDIA ----------------------------");
let account1 = new BankAccount(298675, "KRITART YADAV", 50000)
account1.account_show();

console.log("---------------AFTER DESPOSITING AMOUNT---------------");
account1.account_deposit(10000);
account1.account_show();

console.log("---------------AFTER WITHDRAWING AMOUNT---------------");
account1.account_withdraw(500)
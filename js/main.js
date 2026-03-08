// selector from HTML
let fullname = document.querySelector("#Fullname")
let NationalID = document.querySelector("#National-ID")
let age = document.querySelector("#Age")
let Accounttype = document.querySelector("#Account-type")
let IntialDepositAmount = document.querySelector("#Intial-Deposit_Amount")
let btn = document.querySelector("#logbtn")
let errMess = document.querySelector("#errMess")
let succMess = document.querySelector("#succMess")
let form = document.querySelector("form")
let cancel = document.querySelector("#cancel");

// if user cancel 
cancel.addEventListener("click", function (e) {
    e.preventDefault();
    window.location.href = "https://www.google.com";
});

// variable to save the account data
let bankaccount = null;

// creat variable for account number that have 6 digit
let GenerateID = () => Math.floor(100000 + Math.random() * 900000)

btn.addEventListener("click", (e) => {
    e.preventDefault()
    let userage =+age.value;
    if (userage < 18) {
        errMess.classList.replace("d-none", "d-block")
        succMess.classList.add("d-none");
         return;
    }
    else {
        errMess.classList.replace("d-block", "d-none");
        succMess.classList.replace("d-none", "d-block");
          form.classList.add("d-none");
        localStorage.setItem("Islogin", "True")

        bankaccount = {
            accountnumber: GenerateID(),
            name: fullname.value,
            ID: NationalID.value,
            age: userage,
            type: Accounttype.options[Accounttype.selectedIndex].text,
            balance: (+IntialDepositAmount.value) || 0,
            TransactionHistory: [],
            status: "active"
        };
       
        setTimeout(BankingMenu, 1000)
    }
});

function BankingMenu() {
    let Exit = false;

    while (!Exit) {
    let choice = prompt(
            `Welcome ${bankaccount.name}\n` +
            `Your Current Balance is: ${bankaccount.balance}\n\n` +
            `Please choose an option:\n` +
            `1- Deposit money\n` +
            `2- Withdraw money\n` +
            `3- Check Balance\n` +
            `4- Calculate yearly Interest\n` +
            `5- Transaction History\n` +
            `6- Close Account\n` +
            `7- Exit`
        );

        if (bankaccount.status === "closed" && (choice === "1" || choice === "2")) {
            alert("Account is closed !");
            continue;
        }

        switch (choice) {
            // deposite
            case "1":
                let dAmount = +prompt("Enter amout to deposit:")
                if (dAmount > 0) {
                    bankaccount.balance += dAmount;
                    bankaccount.TransactionHistory.push({
                        type: "Deposite",
                        amount: dAmount,
                        date: new Date().toLocaleTimeString()
                    })
                }
                break;

            // withdraw 
            case "2":
                let wAmount = +prompt("Enter amount to withdraw:")
                if (wAmount > bankaccount.balance) {
                    alert("Not enough balance!");
                }
                else if (wAmount > 0) {
                    bankaccount.balance -= wAmount;
                    bankaccount.TransactionHistory.push({
                        type: "Withdraw",
                        amount: wAmount,
                        date: new Date().toLocaleTimeString()
                    })
                }
                break;

            // Balance
            case "3":
                alert(`Your current balance ${bankaccount.balance}`)
                break;

            // Interest
            case "4":
                let rate = 0;
                if (bankaccount.type.includes("Saving")) rate = 0.10;
                else if (bankaccount.type.includes("Business")) rate = 0.15;
                else rate = 0.05;

                alert(`Expected Yearly Interest: ${bankaccount.balance * rate}`);
                break;

            // History 
            case "5":
                let log = "";
                for (let i = 0; i < bankaccount.TransactionHistory.length; i++) {
                    let history = bankaccount.TransactionHistory[i];
                    log += history.date + " - " + history.type + ": " + history.amount + "\n"
                }
                alert(log || "No transactions found.");
                break;

            // Close
            case "6":
                if (confirm("close this account?")) bankaccount.status = "closed";
                break;

            // Exit 
            case "7":
                Exit = true;
                console.log("Final Summary:", bankaccount);
                break;

            default:
                if (choice !== null) alert("invalid selection!")
                else Exit = true;
        }

    }



}
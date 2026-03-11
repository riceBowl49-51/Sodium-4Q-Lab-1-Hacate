const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);
const FISHPRICE = 50;
const CHIPSPRICE = 25;

function processData() {
    let userName = PARAMS.get("userName");
    document.getElementById("greetings").innerText = `Hello, ${userName}!`;
    
    let amountFish = PARAMS.get("amountFish");
    let amountChips = PARAMS.get("amountChips");

    let totalCost = (FISHPRICE*(Number(amountFish))) + (CHIPSPRICE*(Number(amountChips)))

    document.getElementById("totalCost").innerText = `Your total cost is ${totalCost}!`;

    let amountMoney = PARAMS.get("amountMoney");
    let change = Number(amountMoney) - totalCost

    if (change < 0) {
        document.getElementById("result").innerText = `You don't have enough money!\n You only gave ${amountMoney}! You need ${totalCost - amountMoney} more!`;
    } else {
        document.getElementById("change").innerText = `Your change is ${change}!`;
    }
}
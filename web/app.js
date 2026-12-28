"use strict";
const $ = (id) => document.getElementById(id);
let balance = 10000,
  historyRows = [];
function render(title, delta) {
  const rupees = (n) => "₹" + n.toLocaleString("en-IN");
  $("balance").textContent = rupees(balance);
  historyRows.unshift([title, delta]);
  historyRows = historyRows.slice(0, 5);
  $("history").replaceChildren();
  for (let [label, amount] of historyRows) {
    let line = document.createElement("li"),
      value = document.createElement("span");
    value.textContent = (amount > 0 ? "+" : "−") + rupees(Math.abs(amount));
    line.append(label, value);
    $("history").append(line);
  }
}
function transfer(direction) {
  const value = Number($("amount").value);
  if (!Number.isInteger(value) || value < 1 || value > 100000) {
    $("msg").textContent = "Enter a whole amount from ₹1 to ₹1,00,000.";
    return;
  }
  if (balance + value * direction < 0) {
    $("msg").textContent = "That exceeds the available balance.";
    return;
  }
  const title = direction > 0 ? "Deposit" : "Withdrawal";
  balance += value * direction;
  render(title, value * direction);
  $("msg").textContent = title + " recorded in the simulator.";
}
$("withdraw").onclick = () => transfer(-1);
$("deposit").onclick = () => transfer(1);
$("reset").onclick = () => {
  balance = 10000;
  historyRows = [];
  render("Opening balance", balance);
  $("msg").textContent = "Practice account reset.";
};
render("Opening balance", balance);

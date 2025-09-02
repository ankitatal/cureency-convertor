// Static rates for demo (you can replace with live API later)
const exchangeRates = {
  USD: { INR: 83, EUR: 0.92, USD: 1, GBP: 0.79 },
  INR: { USD: 0.012, EUR: 0.011, INR: 1, GBP: 0.0095 },
  EUR: { USD: 1.09, INR: 90, EUR: 1, GBP: 0.86 },
  GBP: { USD: 1.27, INR: 103, EUR: 1.16, GBP: 1 }
};

const currencies = Object.keys(exchangeRates);

// populate selects
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
currencies.forEach(cur => {
  let o1 = document.createElement("option");
  let o2 = document.createElement("option");
  o1.value = o1.text = cur;
  o2.value = o2.text = cur;
  fromCurrency.add(o1);
  toCurrency.add(o2);
});
fromCurrency.value = "USD";
toCurrency.value = "INR";

document.getElementById("convertBtn").addEventListener("click", convertCurrency);

function convertCurrency(){
  const amount = parseFloat(document.getElementById("amount").value);
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const resultEl = document.getElementById("result");

  if(isNaN(amount)){
    resultEl.innerText = "Please enter a valid number.";
    return;
  }

  if(!exchangeRates[from] || !exchangeRates[from][to]){
    resultEl.innerText = "Rate not available.";
    return;
  }

  const rate = exchangeRates[from][to];
  const converted = amount * rate;
  resultEl.innerText = `${amount} ${from} = ${converted.toFixed(2)} ${to}`;
}

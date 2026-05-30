function calculateLoan() {

    let amount = parseFloat(document.getElementById("amount").value);
    let rate = parseFloat(document.getElementById("rate").value) / 100 / 12;
    let years = parseFloat(document.getElementById("years").value) * 12;

    let monthly =
        amount * rate * Math.pow(1 + rate, years) /
        (Math.pow(1 + rate, years) - 1);

    let total = monthly * years;
    let interest = total - amount;

    document.getElementById("monthly").innerHTML =
        monthly.toFixed(2);

    document.getElementById("total").innerHTML =
        total.toFixed(2);

    document.getElementById("interest").innerHTML =
        interest.toFixed(2);
}
const celsius = document.getElementById("celsius");
const fahrenheit = document.getElementById("fahrenheit");

const fahrenheitInput = document.getElementById("fahrenheitInput");
const celsiusOutput = document.getElementById("celsiusOutput");

// Celsius to Fahrenheit
celsius.addEventListener("input", () => {
    let c = parseFloat(celsius.value);
    if (!isNaN(c)) {
        let f = (c * 9/5) + 32;
        fahrenheit.textContent = f.toFixed(2);
    } else {
        fahrenheit.textContent = "0";
    }
});

// Fahrenheit to Celsius
fahrenheitInput.addEventListener("input", () => {
    let f = parseFloat(fahrenheitInput.value);
    if (!isNaN(f)) {
        let c = (f - 32) * 5/9;
        celsiusOutput.textContent = c.toFixed(2);
    } else {
        celsiusOutput.textContent = "0";
    }
});
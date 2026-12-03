
// THE LITTLE BAKER
// Baking Conversion Calculator

const bakingConversions = {
    flour: { cup: 120, tablespoon: 7.5, teaspoon: 2.5 },
    sugar: { cup: 200, tablespoon: 12.5, teaspoon: 4 },
    brownSugar: { cup: 220, tablespoon: 14, teaspoon: 4.5 },
    butter: { cup: 227, tablespoon: 14, teaspoon: 4.7 },
    cocoa: { cup: 85, tablespoon: 5, teaspoon: 1.7 },
    milk: { cup: 240, tablespoon: 15, teaspoon: 5 },
    oats: { cup: 90, tablespoon: 5.5, teaspoon: 2 }
};

function convertBakingWeight(grams, ingredient, unit) {
    return grams / bakingConversions[ingredient][unit];
}

function convertToGrams(amount, ingredient, unit) {
    return amount * bakingConversions[ingredient][unit];
}

function convertWeight(amount, from, to) {
    const inGrams = {
        g: 1,
        oz: 28.3495,
        lb: 453.592
    };

    return amount * inGrams[from] / inGrams[to];
}

// WEIGHT CONVERTER
document.getElementById("convert-baking").addEventListener("click", function () {
    const amount = Number(document.getElementById("conversion-amount").value);
    const results = document.getElementById("conversion-results");

    if (!Number.isFinite(amount) || amount <= 0) {
        results.textContent = "Please enter a valid amount.";
        return;
    }

    const from = document.getElementById("weight-from").value;
    const to = document.getElementById("weight-to").value;

    const answer = convertWeight(amount, from, to);

    results.textContent = `${amount} ${from} = ${answer.toFixed(2)} ${to}`;
});

// INGREDIENT CONVERTER
document.getElementById("conversion-direction").addEventListener("change", function () {
    document.getElementById("conversion-unit-label").textContent =
        this.value === "to-volume" ? "Convert to:" : "Convert from:";
});
// INGREDIENT CONVERTER
document.getElementById("convert-ingredient").addEventListener("click", function () {
    const amount = Number(document.getElementById("ingredient-amount").value);
    const results = document.getElementById("ingredient-results");

    if (!Number.isFinite(amount) || amount <= 0) {
        results.textContent = "Please enter a valid amount.";
        return;
    }

    const direction = document.getElementById("conversion-direction").value;
    const ingredient = document.getElementById("conversion-ingredient").value;
    const unit = document.getElementById("conversion-unit").value;

    let answer;

    if (direction === "to-volume") {
        answer = convertBakingWeight(amount, ingredient, unit);
        results.textContent = `${amount} g = ${answer.toFixed(2)} ${unit}`;
    } else {
        answer = convertToGrams(amount, ingredient, unit);
        results.textContent = `${amount} ${unit} = ${Math.round(answer)} g`;
    }
});
// TEMPERATURE CONVERTER
document.getElementById("convert-temperature").addEventListener("click", function () {
    const amount = Number(document.getElementById("temperature-amount").value);
    const results = document.getElementById("temperature-results");

    if (document.getElementById("temperature-amount").value.trim() === "" || !Number.isFinite(amount)) {
        results.textContent = "Please enter a valid temperature.";
        return;
    }

    const from = document.getElementById("temperature-from").value;
    const to = document.getElementById("temperature-to").value;

    let answer;

    if (from === "C" && to === "F") {
        answer = (amount * 9 / 5) + 32;
    } else if (from === "F" && to === "C") {
        answer = (amount - 32) * 5 / 9;
    } else {
        answer = amount;
    }

    results.textContent = `${amount}°${from} = ${answer.toFixed(1)}°${to}`;
});

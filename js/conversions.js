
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

// Convert button
document.getElementById("convert-baking").addEventListener("click", function () {
    const type = document.getElementById("conversion-type").value;
    const amount = Number(document.getElementById("conversion-amount").value);
    const results = document.getElementById("conversion-results");

    if (!Number.isFinite(amount) || amount <= 0) {
        results.textContent = "Please enter a valid amount.";
        return;
    }

    let answer;

    if (type === "weight") {
        const from = document.getElementById("weight-from").value;
        const to = document.getElementById("weight-to").value;

        answer = convertWeight(amount, from, to);
        results.textContent = `${amount} ${from} = ${answer.toFixed(2)} ${to}`;
        return;
    }

    const direction = document.getElementById("conversion-direction").value;
    const ingredient = document.getElementById("conversion-ingredient").value;
    const unit = document.getElementById("conversion-unit").value;

    if (direction === "to-volume") {
        answer = convertBakingWeight(amount, ingredient, unit);
        results.textContent = `${amount} g = ${answer.toFixed(2)} ${unit}`;
    } else {
        answer = convertToGrams(amount, ingredient, unit);
        results.textContent = `${amount} ${unit} = ${Math.round(answer)} g`;
    }
});

// Direction label
document.getElementById("conversion-direction").addEventListener("change", function () {
    document.getElementById("conversion-unit-label").textContent =
        this.value === "to-volume" ? "Convert to:" : "Convert from:";
});

// Show and hide conversion options
document.getElementById("conversion-type").addEventListener("change", function () {
    const type = this.value;

    document.getElementById("ingredient-options").hidden = type !== "ingredient";
    document.getElementById("weight-options").hidden = type !== "weight";
});

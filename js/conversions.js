
// THE LITTLE BAKER
// Baking Conversion Calculator

const bakingConversions = {
    flour: {
        name: "Plain Flour",
        cup: 120,
        tablespoon: 7.5,
        teaspoon: 2.5
    },
    sugar: {
        name: "Granulated Sugar",
        cup: 200,
        tablespoon: 12.5,
        teaspoon: 4
    },
    brownSugar: {
        name: "Brown Sugar (packed)",
        cup: 220,
        tablespoon: 14,
        teaspoon: 4.5
    },
    butter: {
        name: "Butter",
        cup: 227,
        tablespoon: 14,
        teaspoon: 4.7
    },
    cocoa: {
        name: "Cocoa Powder",
        cup: 85,
        tablespoon: 5,
        teaspoon: 1.7
    },
    milk: {
        name: "Milk",
        cup: 240,
        tablespoon: 15,
        teaspoon: 5
    },
    oats: {
        name: "Rolled Oats",
        cup: 90,
        tablespoon: 5.5,
        teaspoon: 2
    }
};

function convertBakingWeight(grams, ingredient, unit) {
    const conversion = bakingConversions[ingredient];
    if (!conversion) return null;
    return grams / conversion[unit];
}

function convertToGrams(amount, ingredient, unit) {
    const conversion = bakingConversions[ingredient];
    if (!conversion) return null;
    return amount * conversion[unit];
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
    const direction = document.getElementById("conversion-direction").value;
    const ingredient = document.getElementById("conversion-ingredient").value;
    const amount = Number(document.getElementById("conversion-amount").value);
    const unit = document.getElementById("conversion-unit").value;
    const results = document.getElementById("conversion-results");

    if (!Number.isFinite(amount) || amount <= 0) {
        results.textContent = "Please enter a valid amount.";
        return;
    }

    const type = document.getElementById("conversion-type").value;

    if (type === "weight") {
    const from = document.getElementById("weight-from").value;
    const to = document.getElementById("weight-to").value;

    const answer = convertWeight(amount, from, to);

    results.textContent = `${amount} ${from} = ${answer.toFixed(2)} ${to}`;
    return;
    }
    
    let answer;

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
    const label = document.getElementById("conversion-unit-label");

    label.textContent = this.value === "to-volume"
        ? "Convert to:"
        : "Convert from:";
});

    document.getElementById("conversion-type").addEventListener("change", function () {
    const type = this.value;

    document.getElementById("ingredient-options").hidden = type !== "ingredient";
    document.getElementById("weight-options").hidden = type !== "weight";
});

    document.getElementById("conversion-ingredient").parentElement.hidden = type !== "ingredient";
    document.getElementById("conversion-amount").parentElement.hidden = type !== "ingredient";
    document.getElementById("conversion-unit").parentElement.hidden = type !== "ingredient";
    document.getElementById("weight-options").hidden = type !== "weight";
});

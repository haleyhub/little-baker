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
        teaspoon: 5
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

    if (!conversion || !conversion[unit]) {
        return null;
    }

    const gramsPerUnit = conversion[unit];

    return grams / gramsPerUnit;
}
function convertToGrams(amount, ingredient, unit) {
    const conversion = bakingConversions[ingredient];

    if (!conversion || !conversion[unit]) {
        return null;
    }

    return amount * conversion[unit];
}

// THE LITTLE BAKER
// Baking Ratio Calculator

const bakingRatios = {
    basicCake: {
        name: "Basic Butter Cake",
        flour: 100,
        sugar: 100,
        butter: 100,
        eggs: 100,
        notes: "A classic, rich butter cake."
    },

    poundCake: {
        name: "Pound Cake",
        flour: 100,
        sugar: 100,
        butter: 100,
        eggs: 100,
        notes: "Traditional equal-weight ingredients."
    }
};

console.log("The Little Baker is ready!");

function calculateBakingRatio(flourWeight, ratio) {
    const ingredients = {};

    for (const ingredient in ratio) {
        if (ingredient === "name" || ingredient === "notes") {
            continue;
        }

        ingredients[ingredient] =
            flourWeight * ratio[ingredient] / 100;
    }

    return ingredients;
}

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

document.getElementById("calculate-ratio").addEventListener("click", function () {

    const bakeType = document.getElementById("bake-type").value;
    const flourWeight = Number(document.getElementById("flour-weight").value);
    const results = document.getElementById("ratio-results");

    if (flourWeight <= 0 || !Number.isFinite(flourWeight)) {
        results.textContent = "Please enter a valid flour weight.";
        return;
    }

    const ratio = bakingRatios[bakeType];
    const ingredients = calculateBakingRatio(flourWeight, ratio);

  const ingredientNames = {
    flour: "Flour",
    sugar: "Sugar",
    butter: "Butter",
    eggs: "Eggs"
};

let output = `<h3>${ratio.name}</h3><ul>`;
    for (const ingredient in ingredients) {
     
        
        
const weight = Math.round(ingredients[ingredient] * 10) / 10;

output += `<li>${ingredientNames[ingredient] || ingredient}: ${weight} g</li>`;
    }

    output += `</ul><p>${ratio.notes}</p>`;

    results.innerHTML = output;
});



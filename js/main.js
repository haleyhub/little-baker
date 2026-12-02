// THE LITTLE BAKER
// Baking Ratio Calculator

const bakingRatios = {
    basicCake: {
        name: "Basic Butter Cake",
        flour: 100,
        sugar: 100,
        butter: 100,
        eggs: 100,
        notes: "Classic equal-weight butter cake."
    },

    poundCake: {
        name: "Traditional Pound Cake",
        flour: 100,
        sugar: 100,
        butter: 100,
        eggs: 100,
        notes: "Traditional equal-weight formula."
    },

    victoriaSponge: {
        name: "Victoria Sponge",
        flour: 100,
        sugar: 100,
        butter: 100,
        eggs: 100,
        notes: "A classic British sponge cake."
    },

    bananaCake: {
        name: "Banana Cake",
        flour: 100,
        sugar: 75,
        butter: 60,
        eggs: 50,
        banana: 100,
        notes: "Moist banana cake. Formula is a starting point."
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
    eggs: "Eggs",
    banana: "Mashed Banana"
};

let output = `<h3>${ratio.name}</h3><ul>`;
    for (const ingredient in ingredients) {
     
        
        
const weight = Math.round(ingredients[ingredient] * 10) / 10;

output += `<li>${ingredientNames[ingredient] || ingredient}: ${weight} g</li>`;
    }

    output += `</ul><p>${ratio.notes}</p>`;

    results.innerHTML = output;
});

// PANTRY FINDER MATCHING ENGINE

function findMatchingRecipes(selectedIngredients) {

    const available = new Set(selectedIngredients);

    const matches = pantryRecipes.map(recipe => {

        const missing = recipe.ingredients.filter(
            ingredient => !available.has(ingredient)
        );

        return {
            ...recipe,
            missing: missing,
            canMakeNow: missing.length === 0,
            matchCount: recipe.ingredients.length - missing.length
        };

    });

    return matches.sort((a, b) => {
        return a.missing.length - b.missing.length;
    });
}

// PANTRY FINDER INTERFACE

document.getElementById("find-bakes").addEventListener("click", function () {

    const selectedIngredients = [];

    document.querySelectorAll(".pantry-item:checked").forEach(item => {
        selectedIngredients.push(item.value);
    });

    if (document.getElementById("basic-staples").checked) {
        selectedIngredients.push("flour", "sugar", "salt", "oil");
    }

    const matches = findMatchingRecipes(selectedIngredients);
    const results = document.getElementById("bake-suggestions");

    if (matches.length === 0) {
        results.textContent = "No matching recipes found.";
        return;
    }

    results.innerHTML = "<h3>Your baking ideas</h3>";

    matches.forEach(recipe => {
        const missingText = recipe.missing.length === 0
            ? "You have everything!"
            : "Still needed: " + recipe.missing.join(", ");

        results.innerHTML += `
            <div class="recipe-result">
                <h4>${recipe.name}</h4>
                <p>${recipe.difficulty} · Prep: ${recipe.prepTime} min · Bake: ${recipe.bakeTime} min</p>
                <p>${missingText}</p>
            </div>
        `;
    });

});

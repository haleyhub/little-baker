
// THE LITTLE BAKER
// Baking Ratio Calculator

const bakingRatios = {
    basicCake: {
        name: "Basic Butter Cake",
        flour: 100, sugar: 100, butter: 100, eggs: 100,
        notes: "Classic equal-weight butter cake."
    },
    poundCake: {
        name: "Traditional Pound Cake",
        flour: 100, sugar: 100, butter: 100, eggs: 100,
        notes: "Traditional equal-weight formula."
    },
    victoriaSponge: {
        name: "Victoria Sponge",
        flour: 100, sugar: 100, butter: 100, eggs: 100,
        notes: "A classic British sponge cake."
    },
    bananaCake: {
        name: "Banana Cake",
        flour: 100, sugar: 75, butter: 60,
        eggs: 50, banana: 100,
        notes: "Moist banana cake. Formula is a starting point."
    },
    pancakes: {
        name: "Classic Pancakes",
        flour: 100, milk: 120, eggs: 50,
        butter: 15, sugar: 12, bakingPowder: 4, salt: 1,
        notes: "Soft, fluffy breakfast pancakes."
    },
    buttermilkPancakes: {
        name: "Buttermilk Pancakes",
        flour: 100, buttermilk: 130, eggs: 50,
        butter: 15, sugar: 12, bakingSoda: 1.5,
        bakingPowder: 3, salt: 1,
        notes: "Tender pancakes with a slight tang."
    },
    crepes: {
        name: "Classic Crepes",
        flour: 100, milk: 200, eggs: 100,
        butter: 10, sugar: 5, salt: 1,
        notes: "Thin, delicate crepes. Rest the batter before cooking."
    },
    waffles: {
        name: "Classic Waffles",
        flour: 100, milk: 100, eggs: 50,
        butter: 40, sugar: 15, bakingPowder: 4, salt: 1,
        notes: "Crisp outside and soft inside."
    },
    scones: {
        name: "Classic Scones",
        flour: 100, butter: 50, sugar: 20,
        milk: 60, bakingPowder: 5, salt: 1,
        notes: "Light, tender scones. Handle the dough gently."
    },
    muffins: {
        name: "Basic Muffins",
        flour: 100, sugar: 80, eggs: 50,
        milk: 80, oil: 60, bakingPowder: 4, salt: 1,
        notes: "A versatile base for fruit or chocolate muffins."
    },
    brownies: {
        name: "Chocolate Brownies",
        flour: 40, sugar: 150, butter: 100,
        eggs: 100, cocoa: 30, chocolate: 80,
        notes: "Rich, fudgy-style brownies."
    },
    bananaBread: {
        name: "Banana Bread",
        flour: 100, sugar: 65, butter: 50,
        eggs: 50, banana: 120, bakingSoda: 3,
        salt: 1,
        notes: "Moist banana bread with a soft crumb."
    }
};

function calculateBakingRatio(flourWeight, ratio) {
    const ingredients = {};

    for (const ingredient in ratio) {
        if (ingredient === "name" || ingredient === "notes") continue;

        ingredients[ingredient] =
            flourWeight * ratio[ingredient] / 100;
    }

    return ingredients;
}

const ingredientNames = {
    flour: "Flour",
    sugar: "Sugar",
    butter: "Butter",
    eggs: "Eggs",
    banana: "Mashed Banana",
    milk: "Milk",
    buttermilk: "Buttermilk",
    bakingPowder: "Baking Powder",
    bakingSoda: "Baking Soda",
    salt: "Salt",
    oil: "Oil",
    cocoa: "Cocoa Powder",
    chocolate: "Chocolate"
};

document.getElementById("bake-type").addEventListener("change", function () {
    document.getElementById("ratio-results").innerHTML = "";
});

document.getElementById("calculate-ratio").addEventListener("click", function () {
    const bakeType = document.getElementById("bake-type").value;
    const flourWeight = Number(document.getElementById("flour-weight").value);
    const results = document.getElementById("ratio-results");

    if (flourWeight <= 0 || !Number.isFinite(flourWeight)) {
        results.textContent = "Please enter a valid flour weight.";
        return;
    }

    const ratio = bakingRatios[bakeType];

    if (!ratio) {
        results.textContent = "Please choose a bake.";
        return;
    }

    const ingredients = calculateBakingRatio(flourWeight, ratio);

    let output = `<h3>${ratio.name}</h3><ul>`;

    

for (const ingredient in ingredients) {
    const amount = ingredients[ingredient];
    let display = "";

    if (ingredient === "eggs") {
        const count = amount / 50;
        display = `${Number(count.toFixed(2))} medium eggs (${amount} g)`;

    } else if (ingredient === "bakingPowder") {
        const tsp = Math.round(amount / 4 * 4) / 4;
        display = `${tsp} tsp (${amount} g)`;

    } else if (ingredient === "bakingSoda") {
        const tsp = Math.round(amount / 4.6 * 4) / 4;
        display = `${tsp} tsp (${amount} g)`;

    } else if (ingredient === "salt") {
        const tsp = Math.round(amount / 6 * 4) / 4;
        display = `${tsp} tsp (${amount} g)`;

    } else {
        display = `${Math.round(amount * 10) / 10} g`;
    }

    output += `<li>${ingredientNames[ingredient] || ingredient}: ${display}</li>`;
}



    output += `</ul><p>${ratio.notes}</p>`;
    results.innerHTML = output;
});


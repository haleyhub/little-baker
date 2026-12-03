// THE LITTLE BAKER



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

// 2 main random images
/*
const heroImages = [
    "images/scones.jpg",
    "images/baking-kitchen.jpg"
];

const randomImage = Math.floor(Math.random() * heroImages.length);

document.getElementById("hero-image").src = heroImages[randomImage];
*_

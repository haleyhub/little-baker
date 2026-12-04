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
// INSTALL THE LITTLE BAKER

let deferredPrompt;

const installButton = document.getElementById("install-button");

window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    deferredPrompt = event;
    installButton.hidden = false;
    installButton.textContent = "Install The Little Baker";
});

installButton.addEventListener("click", async () => {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        installButton.hidden = true;
    } else if (navigator.userAgent.includes("Firefox")) {
        alert("Open the Firefox menu (⋮) and choose 'Install' or 'Add to Home screen'.");
    }
});

if (navigator.userAgent.includes("Firefox")) {
    installButton.hidden = false;
    installButton.textContent = "Add to Home Screen";
}

window.addEventListener("appinstalled", () => {
    installButton.hidden = true;
});

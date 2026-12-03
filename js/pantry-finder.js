// PANTRY FINDER RECIPE MATCHING

function findMatchingRecipes(selectedIngredients) {

    return pantryRecipes.map(recipe => {

        const missing = recipe.ingredients.filter(
            ingredient => !selectedIngredients.includes(ingredient)
        );

        return {
            ...recipe,
            missing: missing
        };

    }).sort((a, b) => a.missing.length - b.missing.length);
}

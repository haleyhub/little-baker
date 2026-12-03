// INGREDIENT SUBSTITUTION DATABASE

const substitutions = {

    butter: [
    {
        name: "Neutral cooking oil",
        amount: "80 g",
        suitability: "Good alternative",
        note: "Use for every 100 g butter. Produces a moister, less rich bake. Best for cakes and muffins."
    },
    {
        name: "Margarine",
        amount: "100 g",
        suitability: "Excellent match",
        note: "Use in equal weight. Best for cakes and cookies. Choose baking margarine where possible."
    }
],

    eggs: [
    {
        name: "Unsweetened applesauce",
        amount: "60 g per egg",
        suitability: "Good alternative",
        note: "Adds moisture but little structure. Best for moist cakes and muffins."
    },
    {
        name: "Mashed banana",
        amount: "60 g per egg",
        suitability: "Good alternative",
        note: "Adds moisture and sweetness, with a noticeable banana flavour. Best for muffins and quick breads."
    },
    {
        name: "Flaxseed -ground",
        amount: "1 tbsp flaxseed + 2.5 tbsp water and let sit 5mins  per egg",
        suitability: "Use with caution",
        note: "Adds moisture and tenderness but does not replace the structure eggs provide. Best in simple cakes and muffins."
    },
    {
        name: "Plain yogurt",
        amount: "60 g per egg",
        suitability: "Use with caution",
        note: "Adds moisture and tenderness but does not replace the structure eggs provide. Best in simple cakes and muffins."
    }
],

    milk: [
    {
        name: "Unsweetened soy milk",
        amount: "100 ml per 100 ml milk",
        suitability: "Excellent match",
        note: "Works well in cakes, muffins and pancakes. Choose an unflavoured variety."
    },
    {
        name: "Water",
        amount: "100 ml per 100 ml milk",
        suitability: "Use with caution",
        note: "Works in a pinch, but the bake may be less rich and tender."
    }
],
    
    buttermilk: [
    {
        name: "Milk and lemon juice",
        amount: "240 ml milk + 1 tbsp lemon juice",
        suitability: "Excellent match",
        note: "Mix and leave for 5–10 minutes. Works well in pancakes, muffins and cakes. It provides acidity, though the texture may differ slightly from cultured buttermilk."
    },
    {
        name: "Milk and white vinegar",
        amount: "240 ml milk + 1 tbsp white vinegar",
        suitability: "Excellent match",
        note: "Mix and leave for 5–10 minutes. A practical substitute for many recipes using buttermilk."
    }
],

 "heavy-cream": [
    {
        name: "Milk and melted butter",
        amount: "180 ml milk + 60 g melted butter",
        suitability: "Good alternative",
        note: "Approximate replacement for 240 ml heavy cream in some batters and sauces. It cannot be whipped like cream."
    },
    {
        name: "Evaporated milk",
        amount: "240 ml",
        suitability: "Use with caution",
        note: "Works in some cakes and desserts, but has a thinner consistency and a slightly different flavour."
    }
],

    sugar: [
    {
        name: "Brown sugar",
        amount: "100 g per 100 g white sugar",
        suitability: "Excellent match",
        note: "Works in many cookies, muffins and cakes. Adds moisture, a caramel flavour and a darker colour."
    },
    {
        name: "Caster sugar",
        amount: "100 g per 100 g white sugar",
        suitability: "Excellent match",
        note: "Works in most baking recipes. Its finer crystals dissolve more quickly."
    },
    {
        name: "Coconut sugar",
        amount: "100 g per 100 g white sugar",
        suitability: "Good alternative",
        note: "Adds a deeper caramel-like flavour and darker colour. Texture may differ slightly."
    }
],

    flour: [
    {
        name: "Cake flour",
        amount: "100 g per 100 g all-purpose flour",
        suitability: "Good alternative",
        note: "Produces a softer, more tender crumb. Best for cakes and cupcakes."
    },
    {
        name: "Bread flour",
        amount: "100 g per 100 g all-purpose flour",
        suitability: "Use with caution",
        note: "Higher protein content creates more gluten and a chewier texture. Better for bread than delicate cakes."
    }
],

"baking-powder": [
    {
        name: "Baking soda and cream of tartar",
        amount: "1/4 tsp baking soda + 1/2 tsp cream of tartar",
        suitability: "Excellent match",
        note: "Approximately replaces 1 tsp baking powder. Mix thoroughly with the dry ingredients."
    }
],

"baking-soda": [
    {
        name: "Baking powder",
        amount: "3 tsp per 1 tsp baking soda",
        suitability: "Good alternative",
        note: "Use approximately three times as much. Reduce other acidic ingredients if the recipe allows, as the result may differ."
    }
],

    
    yogurt: [
    {
        name: "Sour cream",
        amount: "100 g per 100 g yogurt",
        suitability: "Excellent match",
        note: "Similar acidity and thickness. Works well in cakes and muffins."
    },
    {
        name: "Buttermilk",
        amount: "100 ml per 100 g yogurt",
        suitability: "Good alternative",
        note: "Thinner consistency. Reduce other liquids slightly if necessary."
    }
],

"sour-cream": [
    {
        name: "Plain full-fat yogurt",
        amount: "100 g per 100 g sour cream",
        suitability: "Excellent match",
        note: "Works well in cakes, muffins and quick breads. Choose thick, unsweetened yogurt."
    },
    {
        name: "Crème fraîche",
        amount: "100 g per 100 g sour cream",
        suitability: "Excellent match",
        note: "Similar richness and consistency, with a slightly milder flavour."
    }
],

cornstarch: [
    {
        name: "Potato starch",
        amount: "100 g per 100 g cornstarch",
        suitability: "Good alternative",
        note: "Useful for thickening sauces and fillings. Results can vary with cooking method."
    },
    {
        name: "Tapioca starch",
        amount: "100 g per 100 g cornstarch",
        suitability: "Good alternative",
        note: "Creates a glossy, slightly stretchy texture. Particularly useful in fruit fillings."
    }
],

vanilla: [
    {
        name: "Vanilla bean paste",
        amount: "1 tsp per 1 tsp vanilla extract",
        suitability: "Excellent match",
        note: "Similar flavour intensity, with visible vanilla seeds."
    },
    {
        name: "Vanilla powder",
        amount: "Use according to product instructions",
        suitability: "Good alternative",
        note: "Concentration varies by brand, so check the packaging."
    }
],

chocolate: [
    {
        name: "Unsweetened cocoa powder and butter",
        amount: "3 tbsp cocoa powder + 1 tbsp butter per 30 g unsweetened chocolate",
        suitability: "Good alternative",
        note: "Works in some recipes. Adjust the fat and liquid balance if needed."
    }
],
};
// INGREDIENT SUBSTITUTION FINDER

document.getElementById("missing-ingredient").addEventListener("change", function () {
    document.getElementById("substitution-results").innerHTML = "";
});
    
document.getElementById("find-substitute").addEventListener("click", function () {

    const ingredient = document.getElementById("missing-ingredient").value;
    
    const results = document.getElementById("substitution-results");

    if (!ingredient) {
        results.textContent = "Please choose an ingredient first.";
        return;
    }

    const options = substitutions[ingredient];

    if (!options || options.length === 0) {
        results.textContent = "No substitutions found yet.";
        return;
    }

    results.innerHTML = "<h3>Possible Substitutes</h3>";

    options.forEach(option => {
        results.innerHTML += `
            <div class="recipe-result">
                <h4>${option.name}</h4>
                <p><strong>Amount:</strong> ${option.amount}</p>
                <p><strong>Suitability:</strong> ${option.suitability}</p>
                <p>${option.note}</p>
            </div>
        `;
    });

});

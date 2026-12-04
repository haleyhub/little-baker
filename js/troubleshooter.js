// BAKING TROUBLESHOOTER
//alert("Troubleshooter JavaScript loaded");
const bakeType = document.getElementById("troubleshooter-bake-type");
const bakeProblem = document.getElementById("bake-problem");
const result = document.getElementById("troubleshooter-result");

const problems = {
    cake: [
        "Cake sank in the middle",
        "Cake is too dense",
        "Cake is dry",
        "Cake cracked on top",
        "Cake did not rise"
    ],
    cookies: [
        "Cookies spread too much",
        "Cookies stayed too thick",
        "Cookies are too hard"
    ],
    bread: [
        "Bread did not rise",
        "Bread is dense",
        "Bread has a hard crust"
    ],
    muffins: [
        "Muffins did not rise",
        "Muffins are dense",
        "Muffins are dry"
    ]
};

bakeType.addEventListener("change", function () {

  //  alert("Cake selection detected!");
    
    bakeProblem.innerHTML = '<option value="">Choose a problem</option>';

    const choices = problems[bakeType.value] || [];

    choices.forEach(problem => {
        const option = document.createElement("option");
        option.value = problem;
        option.textContent = problem;
        bakeProblem.appendChild(option);
    });

    result.textContent = "";
});

bakeProblem.addEventListener("change", function () {

    result.textContent = "";

    if (!this.value) return;

    const heading = document.createElement("h3");
    heading.textContent = this.value;

    result.appendChild(heading);
});

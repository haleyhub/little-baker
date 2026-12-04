// BAKING TROUBLESHOOTER

const bakeType = document.getElementById("bake-type");
const bakeProblem = document.getElementById("bake-problem");
const troubleshootResult = document.getElementById("troubleshooter-result");

const bakingProblems = {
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
        "Cookies are too hard",
        "Cookies are too soft",
        "Cookies browned too quickly"
    ],
    bread: [
        "Bread did not rise",
        "Bread is dense",
        "Bread has a hard crust",
        "Bread collapsed",
        "Bread is gummy inside"
    ],
    muffins: [
        "Muffins did not rise",
        "Muffins are dense",
        "Muffins are dry",
        "Muffins have flat tops",
        "Muffins have tunnels inside"
    ]
};

// UPDATE PROBLEM LIST

bakeType.addEventListener("change", function () {

    bakeProblem.replaceChildren();

    const firstOption = document.createElement("option");
    firstOption.value = "";
    firstOption.textContent = "Choose a problem";
    bakeProblem.appendChild(firstOption);

    const problems = bakingProblems[this.value] || [];

    problems.forEach(problem => {
        const option = document.createElement("option");
        option.value = problem;
        option.textContent = problem;
        bakeProblem.appendChild(option);
    });

    troubleshootResult.replaceChildren();
});

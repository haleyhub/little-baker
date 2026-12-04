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
// BAKING PROBLEM SOLUTIONS

const troubleshootingAdvice = {

    "Cake": {},

    "cake": {
        "Cake sank in the middle": "Possible causes: underbaking, opening the oven door too early, or too much raising agent. Try checking doneness before removing the cake and measure baking powder carefully.",
        "Cake is too dense": "Possible causes: overmixing, too much flour, or insufficient raising agent. Measure flour accurately and mix only until combined.",
        "Cake is dry": "Possible causes: overbaking or too much flour. Check the cake a little earlier and weigh ingredients rather than using cups.",
        "Cake cracked on top": "Possible causes: oven temperature too high or the tin placed too high. Try a slightly lower temperature and check your oven with a thermometer.",
        "Cake did not rise": "Possible causes: expired baking powder, incorrect measurements, or overmixing. Check the raising agent's freshness."
    },

    "cookies": {
        "Cookies spread too much": "Possible causes: butter too soft, dough too warm, or too little flour. Chill the dough before baking and measure flour accurately.",
        "Cookies stayed too thick": "Possible causes: dough too cold, too much flour, or insufficient spreading. Check measurements and allow chilled dough to soften slightly.",
        "Cookies are too hard": "Possible causes: overbaking or too much flour. Remove them when the edges are set; they will firm up as they cool.",
        "Cookies are too soft": "They may be underbaked or still warm. Allow them to cool completely before judging their texture.",
        "Cookies browned too quickly": "Possible causes: oven too hot or dark baking trays. Check oven temperature and consider using a lighter tray."
    },

    "bread": {
        "Bread did not rise": "Possible causes: inactive yeast, liquid that was too hot, or a cold proving environment. Check yeast freshness and use lukewarm liquid.",
        "Bread is dense": "Possible causes: insufficient kneading, underproofing, or too much flour. Check dough texture and allow enough time to rise.",
        "Bread has a hard crust": "Possible causes: too much baking time or insufficient moisture. Check baking time and try adding steam where appropriate.",
        "Bread collapsed": "Possible causes: overproofing or too much yeast. Try a shorter second rise and check the dough before baking.",
        "Bread is gummy inside": "Possible causes: underbaking or slicing while hot. Bake until fully cooked and let it cool before slicing."
    },

    "muffins": {
        "Muffins did not rise": "Possible causes: expired baking powder or overmixing. Check the raising agent and mix gently until just combined.",
        "Muffins are dense": "Possible causes: overmixing or too much flour. Fold wet and dry ingredients together gently.",
        "Muffins are dry": "Possible causes: overbaking or too much flour. Check them a few minutes earlier and measure accurately.",
        "Muffins have flat tops": "Possible causes: oven temperature too low or insufficient raising agent. Check oven temperature and baking powder freshness.",
        "Muffins have tunnels inside": "Usually caused by overmixing. Stir gently; a few lumps in muffin batter are perfectly fine."
    }
};
// DISPLAY TROUBLESHOOTING ADVICE

bakeProblem.addEventListener("change", function () {

    troubleshootResult.replaceChildren();

    const type = bakeType.value;
    const problem = this.value;

    if (!type || !problem) return;

    const advice = troubleshootingAdvice[type][problem];

    const heading = document.createElement("h3");
    heading.textContent = problem;

    const paragraph = document.createElement("p");
    paragraph.textContent = advice;

    troubleshootResult.appendChild(heading);
    troubleshootResult.appendChild(paragraph);
});

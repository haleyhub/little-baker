function togglePanLength() {

    const originalType = document.getElementById("original-pan").value;
    const newType = document.getElementById("new-pan").value;

    document.getElementById("original-length").style.display =
        originalType === "rectangular" ? "block" : "none";

    document.getElementById("new-length").style.display =
        newType === "rectangular" ? "block" : "none";
}

document.getElementById("original-pan").addEventListener("change", togglePanLength);
document.getElementById("new-pan").addEventListener("change", togglePanLength);

document.getElementById("convert-pan").addEventListener("click", function () {

    const originalType = document.getElementById("original-pan").value;
    const newType = document.getElementById("new-pan").value;

    const originalWidth = Number(document.getElementById("original-width").value);
    const originalLength = Number(document.getElementById("original-length").value);

    const newWidth = Number(document.getElementById("new-width").value);
    const newLength = Number(document.getElementById("new-length").value);

    const result = document.getElementById("pan-result");

    function panArea(type, width, length) {
        if (type === "round") {
            return Math.PI * (width / 2) ** 2;
        }

        if (type === "square") {
            return width * width;
        }

        return width * length;
    }

    if (
        !originalWidth || !newWidth ||
        originalWidth <= 0 || newWidth <= 0 ||
        (originalType === "rectangular" && originalLength <= 0) ||
        (newType === "rectangular" && newLength <= 0)
    ) {
        result.textContent = "Please enter valid pan dimensions.";
        return;
    }

    const originalArea = panArea(originalType, originalWidth, originalLength);
    const newArea = panArea(newType, newWidth, newLength);

    const difference = ((newArea / originalArea) - 1) * 100;

const multiplier = newArea / originalArea;

result.innerHTML = `
    <h3>Pan Conversion Result</h3>

    <p>Batter adjustment: ${difference >= 0 ? "+" : ""}${difference.toFixed(1)}%</p>
    <p>Batter multiplier: ×${multiplier.toFixed(2)}</p>  `;
    // <p>${difference > 0 ? "You need more batter." : difference < 0 ? "You need less batter." : "The batter quantity stays the same."}</p>
  

});

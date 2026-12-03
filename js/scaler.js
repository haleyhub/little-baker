// RECIPE SCALER - IMAGE PREVIEW AND OCR

const recipeImage = document.getElementById("recipe-image");
const scalerPreview = document.getElementById("scaler-preview");

recipeImage.addEventListener("change", async function () {

    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        alert("Please choose an image.");
        return;
    }

    const imageURL = URL.createObjectURL(file);

    scalerPreview.innerHTML = `
        <h3>Your Recipe Photo</h3>
        <img src="${imageURL}"
             alt="Uploaded recipe"
             style="max-width:100%; border-radius:12px;">
        <p>Reading your recipe...</p>
    `;

    try {
        const result = await Tesseract.recognize(file, "eng");

        scalerPreview.innerHTML += `
            <h3>Recognised Recipe Text</h3>
            <pre style="white-space:pre-wrap; text-align:left;">${result.data.text}</pre>
        `;

    } catch (error) {
        scalerPreview.innerHTML +=
            "<p>Sorry, the recipe could not be read. Please try another image.</p>";
    }
});

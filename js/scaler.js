
// RECIPE SCALER - IMAGE PREVIEW

const recipeImage = document.getElementById("recipe-image");
const scalerPreview = document.getElementById("scaler-preview");

recipeImage.addEventListener("change", function () {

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
    `;
});


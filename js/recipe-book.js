//alert("test e");
// MY RECIPE BOOK
// Local recipe storage using IndexedDB
const recipeList = document.getElementById("recipe-list");
const DB_NAME = "LittleBakerRecipes";
const DB_VERSION = 1;
const STORE_NAME = "recipes";
const DEFAULT_CATEGORIES = [
    "Cakes",
    "Cookies",
    "Breads",
    "Pastries",
    "Desserts",
    "Other"
];


// AUTOMATIC JSON BACKUP

let backupFileHandle = null;

function photoToDataURL(photo) {
    if (!photo) return Promise.resolve(null);

    if (typeof photo === "string") {
        return Promise.resolve(photo);
    }

    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(reader.error);

        reader.readAsDataURL(photo);
    });
}

async function createRecipeBackup() {

    return new Promise((resolve, reject) => {

        const transaction = recipeDB.transaction(
            STORE_NAME, "readonly"
        );

        const request = transaction
            .objectStore(STORE_NAME)
            .getAll();

        request.onsuccess = async function () {

            try {
                const recipes = await Promise.all(
                    request.result.map(async recipe => {

                        const photoFiles = Array.isArray(recipe.photos)
                            ? recipe.photos
                            : (recipe.photo ? [recipe.photo] : []);

                        const photos = await Promise.all(
                            photoFiles.map(photoToDataURL)
                        );

                        return {
                            ...recipe,
                            photos: photos,
                            photo: recipe.photo
                                ? await photoToDataURL(recipe.photo)
                                : null
                        };
                    })
                );

                resolve({
                    categories: recipeCategories,
                    recipes: recipes,
                    backupDate: new Date().toISOString()
                });

            } catch (error) {
                reject(error);
            }
        };

        request.onerror = () => reject(request.error);
    });
}

async function writeAutomaticBackup() {

    if (!backupFileHandle) return false;

    const backup = await createRecipeBackup();

    const blob = new Blob(
        [JSON.stringify(backup, null, 2)],
        { type: "application/json" }
    );

    const writable = await backupFileHandle.createWritable();

    await writable.write(blob);
    await writable.close();

    return true;
}


let recipeCategories = JSON.parse(
    localStorage.getItem("littleBakerCategories")
) || [...DEFAULT_CATEGORIES];

let recipeDB;
let editingRecipeId = null;
let editingRecipePhoto = null;

// OPEN DATABASE
const dbRequest = indexedDB.open(DB_NAME, DB_VERSION);

dbRequest.onupgradeneeded = function (event) {
    const db = event.target.result;

    if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, {
            keyPath: "id",
            autoIncrement: true
        });
    }
};

/*dbRequest.onsuccess = function (event) {
    recipeDB = event.target.result;
    displayRecipes();
};   */
dbRequest.onsuccess = function (event) {
    recipeDB = event.target.result;

    const transaction = recipeDB.transaction(STORE_NAME, "readonly");
    const store = transaction.objectStore(STORE_NAME);
    const request = store.count();

    request.onsuccess = function () {
       // alert("Recipes stored: " + request.result);
        displayRecipes();
    };
};

dbRequest.onerror = function () {
    alert("Could not open your Recipe Book.");
};

// ELEMENTS
const addRecipeButton = document.getElementById("add-recipe");
console.log("Add button:", addRecipeButton);
const recipeForm = document.getElementById("recipe-form");
const saveRecipeButton = document.getElementById("save-recipe");
//alert(saveRecipeButton ? "Button found" : "Button NOT found");
const cancelRecipeButton = document.getElementById("cancel-recipe");
const addCategoryButton = document.getElementById("add-category");
const deleteCategoryButton = document.getElementById("delete-category");
const categorySelect = document.getElementById("recipe-category");

function populateCategorySelect() {
    categorySelect.replaceChildren();

    recipeCategories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categorySelect.appendChild(option);
    });
}

categorySelect.addEventListener("change", function () {
    recipeList.replaceChildren();
});
populateCategorySelect();

categorySelect.addEventListener("change", function () {
    recipeList.replaceChildren();
});

renderCategoryIndex();
addCategoryButton.addEventListener("click", function () {
    const category = prompt("Enter a new section name:");

    if (!category || !category.trim()) return;

    const newCategory = category.trim();

    if (recipeCategories.includes(newCategory)) {
        alert("This section already exists.");
        return;
    }

    recipeCategories.push(newCategory);

    localStorage.setItem(
        "littleBakerCategories",
        JSON.stringify(recipeCategories)
    );

    populateCategorySelect();
    renderCategoryIndex();
});

deleteCategoryButton.addEventListener("click", function () {

    if (!selectedCategory) {
        alert("Please select a section first.");
        return;
    }

    if (DEFAULT_CATEGORIES.includes(selectedCategory)) {
        alert("Default sections cannot be deleted.");
        return;
    }

    if (!confirm("Delete '" + selectedCategory + "'? Its recipes will be moved to Other.")) {
        return;
    }

    const transaction = recipeDB.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);

store.openCursor().onsuccess = function (event) {
    const cursor = event.target.result;

    if (!cursor) return;

    const recipe = cursor.value;

    if (recipe.category === selectedCategory) {
        recipe.category = "Other";
        cursor.update(recipe);
    }

    cursor.continue();
};
    
    transaction.oncomplete = function () {

        recipeCategories = recipeCategories.filter(
            category => category !== selectedCategory
        );

        localStorage.setItem(
            "littleBakerCategories",
            JSON.stringify(recipeCategories)
        );

        selectedCategory = null;

        populateCategorySelect();
        renderCategoryIndex();
        displayRecipes();

        alert("Section deleted. Its recipes are now under Other.");
    };
});

// RECIPE BOOK SECTION DIVIDERS

let selectedCategory = null;

function renderCategoryIndex() {

    const index = document.getElementById("recipe-index");
    index.replaceChildren();

    recipeCategories.forEach(category => {

        const folder = document.createElement("button");
        folder.className = "recipe-folder";
        folder.textContent = category;

    folder.addEventListener("click", function () {
    selectedCategory = category;
    const detail = document.getElementById("recipe-detail");
    if (detail) detail.replaceChildren();
    document.querySelectorAll(".recipe-folder").forEach(tab => {
        tab.classList.remove("active");
    });

    folder.classList.add("active");

    displayRecipes();
    });

        index.appendChild(folder);
    });
}

renderCategoryIndex();

// SHOW FORM
addRecipeButton.addEventListener("click", function () {
    recipeForm.hidden = false;
});
// CANCEL FORM
// CANCEL FORM
cancelRecipeButton.addEventListener("click", function () {
    recipeForm.reset();

    editingRecipeId = null;
    editingRecipePhoto = null;

    saveRecipeButton.textContent = "Save Recipe";
    document.getElementById("cancel-edit").hidden = true;

    recipeForm.hidden = true;
});
// SAVE RECIPE
saveRecipeButton.addEventListener("click", async function () {
    //alert("Save button clicked");
    //alert(recipeDB ? "Database ready" : "Database NOT ready");
    if (!recipeDB) {
        alert("Recipe Book is still loading. Please try again.");
        return;
    }

    const name = document.getElementById("recipe-name").value.trim();
    //  alert("Recipe name: " + name); 
    if (!name) {
        alert("Please enter a recipe name.");
        return;
    }

alert("Backup handle selected: " + !!backupFileHandle);

    const cameraPhoto = document.getElementById("recipe-camera").files[0];
    const galleryPhotos = Array.from(
    document.getElementById("recipe-gallery").files
    );

    let photos = cameraPhoto
    ? [cameraPhoto, ...galleryPhotos]
    : galleryPhotos;

    if (photos.length > 3) {
    alert("Please select no more than 3 photos.");
    return;
    }

    
// SELECT BACKUP FILE ON FIRST SAVE
if (!backupFileHandle) {

    if (!window.showSaveFilePicker) {
        alert("Automatic file backup is not supported by this browser.");
    } else {
        try {
            backupFileHandle = await window.showSaveFilePicker({
                suggestedName: "LittleBakerBackup.json",
                types: [{
                    description: "JSON Backup",
                    accept: {
                        "application/json": [".json"]
                    }
                }]
            });
        } catch (error) {
            if (error.name !== "AbortError") {
                alert("Could not select backup file: " + error.message);
            }
        }
    }
}


    
   //  alert("Photo selection passed");
    const recipe = {
        //id: editingRecipeId || undefined,
        ...(editingRecipeId ? { id: editingRecipeId } : {}),
        
        name: name,
        category: document.getElementById("recipe-category").value,
        photos: photos.length ? photos : (editingRecipePhoto || []),
        ingredients: document.getElementById("recipe-ingredients").value,
        method: document.getElementById("recipe-method").value,
        notes: document.getElementById("recipe-notes").value,
        dateAdded: new Date().toISOString()
    };
   // alert("Recipe object created");
    console.log(recipe);
    console.log("Recipe ID:", recipe.id);
    console.log("Photo:", recipe.photo);
    const transaction = recipeDB.transaction(STORE_NAME, "readwrite");

    //alert("Transaction started");
    

const store = transaction.objectStore(STORE_NAME);

// Save new recipe or update existing recipe
if (editingRecipeId) {

    const request = store.get(editingRecipeId);

    request.onsuccess = function () {

        const existing = request.result || {};

        store.put({
            ...existing,
            ...recipe,

            photos: photos.length
                ? photos
                : (existing.photos || editingRecipePhoto || []),

            annotation: existing.annotation || recipe.annotation
        });
    };

} else {
    store.add(recipe);
}

transaction.oncomplete = async function () {

    try {
        if (backupFileHandle) {
            await writeAutomaticBackup();

            alert("Recipe saved and automatic backup updated!");
        } else {
            alert("Recipe saved, but automatic backup is not set up yet.");
        }

    } catch (error) {
        alert("Recipe saved, but backup failed: " + error.message);
    }

    // Clear all fields
    document.getElementById("recipe-name").value = "";
    document.getElementById("recipe-category").selectedIndex = 0;
    document.getElementById("recipe-camera").value = "";
    document.getElementById("recipe-gallery").value = "";
    document.getElementById("recipe-ingredients").value = "";
    document.getElementById("recipe-method").value = "";
    document.getElementById("recipe-notes").value = "";

    // Clear editing mode
    editingRecipeId = null;
    editingRecipePhoto = null;

    // Reset buttons
    saveRecipeButton.textContent = "Save Recipe";
    document.getElementById("cancel-edit").hidden = true;

    // Hide form
    recipeForm.hidden = true;

    // Refresh recipe list
    displayRecipes();
};



    
transaction.onerror = function () {
    alert("Could not save the recipe: " + transaction.error);
};
});



    
// DISPLAY SAVED RECIPES

function displayRecipes() {
    // alert("displayRecipes is running");
    if (!recipeDB) return;

    const list = document.getElementById("recipe-list");
    list.replaceChildren();

    const transaction = recipeDB.transaction(STORE_NAME, "readonly");
    const store = transaction.objectStore(STORE_NAME);

    
    store.openCursor().onsuccess = function (event) {

        const cursor = event.target.result;
        
        // alert(cursor ? "Recipe found: " + cursor.value.name : "No recipes found");
        if (!cursor) return;

        const recipe = cursor.value;

        if (selectedCategory && recipe.category !== selectedCategory) {
            cursor.continue();
            return;
        }

        const card = document.createElement("div");
        card.className = "recipe-card";

        const content = document.createElement("div");
        content.className = "recipe-card-content";

    const recipePhotos = recipe.photos || (recipe.photo ? [recipe.photo] : []);

    const photoContainer = document.createElement("div");
    photoContainer.className = "recipe-photo-container";
        
        recipePhotos.slice(0, 3).forEach(photo => {
        const image = document.createElement("img");
          image.src = URL.createObjectURL(photo);
          image.alt = recipe.name;
          image.className = "recipe-thumbnail";
          photoContainer.appendChild(image);
          
    });

        content.appendChild(photoContainer);


        
        const details = document.createElement("div");
        details.className = "recipe-card-details";

        const title = document.createElement("h3");
        title.textContent = recipe.name;
        details.appendChild(title);

        const category = document.createElement("p");
        category.textContent = recipe.category;
        details.appendChild(category);

        const viewButton = document.createElement("button");
        viewButton.textContent = "Open Recipe";
        viewButton.addEventListener("click", function () {
            showRecipe(recipe);
        });

        details.appendChild(viewButton);
        const editButton = document.createElement("button");
editButton.textContent = "Edit";

editButton.addEventListener("click", function () {
    editRecipe(recipe);
});

details.appendChild(editButton);
        const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete";

deleteButton.addEventListener("click", function () {
    if (!confirm("Delete this recipe permanently?")) return;

    const transaction = recipeDB.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);

    store.delete(recipe.id);

    transaction.oncomplete = function () {
        displayRecipes();
    };
});

details.appendChild(deleteButton);
        content.appendChild(details);
        card.appendChild(content);
        list.appendChild(card);

        cursor.continue();
    };
}

function editRecipe(recipe) {

    editingRecipeId = recipe.id;
    editingRecipePhoto = recipe.photos || (recipe.photo ? [recipe.photo] : []);

    document.getElementById("recipe-name").value = recipe.name;
    document.getElementById("recipe-category").value = recipe.category;
    document.getElementById("recipe-ingredients").value = recipe.ingredients;
    document.getElementById("recipe-method").value = recipe.method;
    document.getElementById("recipe-notes").value = recipe.notes;

    document.getElementById("recipe-camera").value = "";
    document.getElementById("recipe-gallery").value = "";

    recipeForm.hidden = false;

    saveRecipeButton.textContent = "Update Recipe";
    document.getElementById("cancel-edit").hidden = false;

    recipeForm.scrollIntoView({ behavior: "smooth" });
}
// OPEN INDIVIDUAL RECIPE
function showRecipe(recipe) {

    let detail = document.getElementById("recipe-detail");

    if (!detail) {
        detail = document.createElement("div");
        detail.id = "recipe-detail";
        document.getElementById("recipe-book").appendChild(detail);
    }

    detail.replaceChildren();

// ANNOTATION CONTROLS
const annotationTools = document.createElement("div");

annotationTools.className = "annotation-tools";

const drawButton = document.createElement("button");
drawButton.textContent = "Draw";

const clearButton = document.createElement("button");
clearButton.textContent = "Clear";

annotationTools.appendChild(drawButton);
annotationTools.appendChild(clearButton);
 const penColor = document.createElement("select");

["Black", "Red", "Blue", "Green"].forEach(color => {
    const option = document.createElement("option");
    option.value = color.toLowerCase();
    option.textContent = color;
    penColor.appendChild(option);
});

annotationTools.appendChild(penColor);

     const eraserButton = document.createElement("button");
     eraserButton.textContent = "Eraser";
annotationTools.appendChild(eraserButton);

     const penSize = document.createElement("select");

[
    { value: 2, label: "Fine" },
    { value: 4, label: "Medium" },
    { value: 7, label: "Thick" }
].forEach(size => {
    const option = document.createElement("option");
    option.value = size.value;
    option.textContent = size.label;
    penSize.appendChild(option);
});

annotationTools.appendChild(penSize);




    const saveDrawingButton = document.createElement("button");
saveDrawingButton.textContent = "Save Annotations";
annotationTools.appendChild(saveDrawingButton);

detail.appendChild(annotationTools);
    
//END  ANNOTATION CONTROLS
    
    // DRAWING LAYER
const drawingCanvas = document.createElement("canvas");
drawingCanvas.className = "recipe-annotation-canvas";
detail.appendChild(drawingCanvas);

    const ctx = drawingCanvas.getContext("2d");

    saveDrawingButton.addEventListener("click", function () {

    const annotation = drawingCanvas.toDataURL("image/png");

    const transaction = recipeDB.transaction(STORE_NAME, "readwrite");
    const store = transaction.objectStore(STORE_NAME);

    const request = store.get(recipe.id);

    request.onsuccess = function () {
        const savedRecipe = request.result;

        if (!savedRecipe) {
            alert("Recipe not found.");
            return;
        }

        savedRecipe.annotation = annotation;

        store.put(savedRecipe);
    };

    transaction.oncomplete = function () {
        alert("Annotations saved!");
    };

    transaction.onerror = function () {
        alert("Could not save annotations.");
    };

})

    
let savedAnnotation = recipe.annotation || null;

    
let isDrawing = false;
let isDrawMode = false;
let isErasing = false;
let lastX = 0;
let lastY = 0;

    // DRAWING EVENTS
drawingCanvas.addEventListener("pointerdown", function (event) {
    if (!isDrawMode) return;

    isDrawing = true;

    const rect = drawingCanvas.getBoundingClientRect();
    lastX = event.clientX - rect.left;
    lastY = event.clientY - rect.top;

    drawingCanvas.setPointerCapture(event.pointerId);

    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
});

drawingCanvas.addEventListener("pointermove", function (event) {
    if (!isDrawing) return;

    const rect = drawingCanvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    ctx.strokeStyle = penColor.value;
    ctx.lineWidth = Number(penSize.value);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.globalCompositeOperation = isErasing
        ? "destination-out"
        : "source-over";

    ctx.lineTo(x, y);
    ctx.stroke();

    lastX = x;
    lastY = y;
});

drawingCanvas.addEventListener("pointerup", function () {
    isDrawing = false;
});

drawingCanvas.addEventListener("pointercancel", function () {
    isDrawing = false;
});

// ERASER MODE
eraserButton.addEventListener("click", function () {
    isErasing = !isErasing;
    isDrawMode = true;

    drawingCanvas.style.pointerEvents = "auto";
    drawingCanvas.style.touchAction = "none";

    drawButton.textContent = "Stop Drawing";
    eraserButton.textContent = isErasing ? "Pen" : "Eraser";
});

// CLEAR ALL DRAWINGS
clearButton.addEventListener("click", function () {
    if (!confirm("Clear all annotations on this recipe?")) return;

    ctx.clearRect(
        0,
        0,
        drawingCanvas.width,
        drawingCanvas.height
    );
});
    // TOGGLE DRAW MODE
drawButton.addEventListener("click", function () {
    isDrawMode = !isDrawMode;

    drawingCanvas.style.pointerEvents = isDrawMode ? "auto" : "none";
    drawingCanvas.style.touchAction = isDrawMode ? "none" : "auto";

    drawButton.textContent = isDrawMode ? "Stop Drawing" : "Draw";
});

    
    
    const heading = document.createElement("h2");
    heading.textContent = recipe.name;
    detail.appendChild(heading);

    const recipePhotos = recipe.photos || (recipe.photo ? [recipe.photo] : []);

    recipePhotos.slice(0, 3).forEach(photo => {
    const image = document.createElement("img");
    image.src = URL.createObjectURL(photo);
    image.alt = recipe.name;
    image.className = "recipe-detail-photo";
    detail.appendChild(image);
});
    function addSection(title, content) {
        const heading = document.createElement("h3");
        heading.textContent = title;

        const paragraph = document.createElement("p");
        paragraph.style.whiteSpace = "pre-wrap";
        paragraph.textContent = content || "Not added yet.";

        detail.appendChild(heading);
        detail.appendChild(paragraph);
    }

    addSection("Ingredients", recipe.ingredients);
    addSection("Method", recipe.method);
    addSection("My Notes", recipe.notes);


    detail.appendChild(drawingCanvas);

// SIZE DRAWING CANVAS
requestAnimationFrame(function () {

    const canvasTop = annotationTools.offsetHeight + 10;

    const canvasHeight = detail.scrollHeight - canvasTop;

    const canvasWidth = detail.clientWidth;

    drawingCanvas.style.top = canvasTop + "px";
    drawingCanvas.style.width = canvasWidth + "px";
    drawingCanvas.style.height = canvasHeight + "px";

    drawingCanvas.width = canvasWidth;
    drawingCanvas.height = canvasHeight;

    // RESTORE SAVED ANNOTATIONS
    if (savedAnnotation) {
        const savedImage = new Image();

        savedImage.onload = function () {
            ctx.drawImage(savedImage, 0, 0);
        };

        savedImage.src = savedAnnotation;
    }

});
    
   
    const closeButton = document.createElement("button");
    closeButton.textContent = "Back to Recipe Book";
    closeButton.addEventListener("click", function () {
        detail.replaceChildren();
    });

    detail.appendChild(closeButton);

    detail.scrollIntoView({ behavior: "smooth" });
}

// EXPORT RECIPE BOOK


document.getElementById("export-recipes").addEventListener("click", async function () {

    function photoToDataURL(photo) {
        if (!photo) return Promise.resolve(null);

        // Already converted
        if (typeof photo === "string") {
            return Promise.resolve(photo);
        }

        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = () => reject(reader.error);
            reader.readAsDataURL(photo);
        });
    }

    try {
        const transaction = recipeDB.transaction(STORE_NAME, "readonly");
        const request = transaction.objectStore(STORE_NAME).getAll();

        request.onsuccess = async function () {

            try {
                const recipes = await Promise.all(
                    request.result.map(async recipe => {

                        const photoFiles = Array.isArray(recipe.photos)
                            ? recipe.photos
                            : (recipe.photo ? [recipe.photo] : []);

                        const photos = await Promise.all(
                            photoFiles.map(photoToDataURL)
                        );

              /*          return {
                            ...recipe,
                            photos: photos,
                            photo: recipe.photo
                                ? await photoToDataURL(recipe.photo)
                                : null
                        };     */

                          return {
                          ...recipe,
                          photos: photos,
                          photo: null
                        };
                    })
                );

                const backup = {
                    categories: recipeCategories,
                    recipes: recipes,
                    backupDate: new Date().toISOString()
                };

                const blob = new Blob(
                    [JSON.stringify(backup)],
                    { type: "application/json" }
                );

                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");

                link.href = url;
                link.download = "Recipes-Backup.json";
                link.click();

                setTimeout(() => URL.revokeObjectURL(url), 1000);

                alert("Recipe backup exported successfully!");

            } catch (error) {
                alert("Backup failed: " + error.message);
            }
        };

        request.onerror = function () {
            alert("Could not read recipes for backup.");
        };

    } catch (error) {
        alert("Backup failed: " + error.message);
    }
});

// IMPORT RECIPE BOOK

const importButton = document.getElementById("import-recipes");
const importFile = document.getElementById("import-file");

importButton.addEventListener("click", function () {
    importFile.click();
});

importFile.addEventListener("change", async function () {

    const file = importFile.files[0];
    if (!file) return;

    try {
        const backup = JSON.parse(await file.text());

        if (!Array.isArray(backup.recipes) ||
            !Array.isArray(backup.categories)) {
            throw new Error("Invalid backup file");
        }

        // Convert Base64 data URL back to Blob
        function dataURLToBlob(dataURL) {
            if (!dataURL) return null;

            const parts = dataURL.split(",");
            const mime = parts[0].match(/:(.*?);/)[1];
            const binary = atob(parts[1]);
            const bytes = new Uint8Array(binary.length);

            for (let i = 0; i < binary.length; i++) {
                bytes[i] = binary.charCodeAt(i);
            }

            return new Blob([bytes], { type: mime });
        }

        const transaction = recipeDB.transaction(
            STORE_NAME,
            "readwrite"
        );

        const store = transaction.objectStore(STORE_NAME);

        for (const originalRecipe of backup.recipes) {

            const recipe = { ...originalRecipe };

            // Remove old ID so IndexedDB assigns a new one
            delete recipe.id;

            // Restore gallery photos
            if (Array.isArray(recipe.photos)) {
                recipe.photos = recipe.photos.map(photo =>
                    dataURLToBlob(photo)
                ).filter(Boolean);
            } else {
                recipe.photos = [];
            }

            // Restore legacy single photo
            recipe.photo = recipe.photo
                ? dataURLToBlob(recipe.photo)
                : null;

            store.add(recipe);
        }

        transaction.oncomplete = function () {

            recipeCategories = [
                ...new Set([
                    ...recipeCategories,
                    ...backup.categories
                ])
            ];

            localStorage.setItem(
                "littleBakerCategories",
                JSON.stringify(recipeCategories)
            );

            populateCategorySelect();
            displayRecipes();

            alert("Recipe Book restored successfully!");

            importFile.value = "";
        };

        transaction.onerror = function () {
            alert("Could not restore the backup.");
            importFile.value = "";
        };

    } catch (error) {
        console.error("Import error:", error);
        alert("This is not a valid Recipe Book backup.");
        importFile.value = "";
    }
});

// REQUEST PERSISTENT LOCAL STORAGE

document.getElementById("cancel-edit").addEventListener("click", function () {
    editingRecipeId = null;
    editingRecipePhoto = null;

    recipeForm.reset();
    recipeForm.hidden = true;

    saveRecipeButton.textContent = "Save Recipe";
    this.hidden = true;
});

async function requestPersistentStorage() {
    if (navigator.storage && navigator.storage.persist) {
        const granted = await navigator.storage.persist();

        console.log(
            granted
                ? "Persistent storage granted."
                : "Persistent storage not granted."
        );
    }
}

requestPersistentStorage();

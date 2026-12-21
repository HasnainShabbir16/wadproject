
const productForm = document.getElementById("productForm");
const productList = document.getElementById("productList");
const message = document.getElementById("message");
const submitButton = document.getElementById("submitButton");
const cancelEditButton = document.getElementById("cancelEditButton");
const imageInput = productForm.elements.image;
let editingProductId = null;

function escapeHtml(value) {
    const element = document.createElement("span");
    element.textContent = value == null ? "" : String(value);
    return element.innerHTML;
}

// Fetch and display all perfumes
async function loadProducts() {
    try {
        const response = await fetch("/api/admin/products");
        const products = await response.json();
        if (!response.ok) throw new Error(products.message || "Unable to load products.");

        productList.innerHTML = "";

        if (products.length === 0) {
            productList.innerHTML = `<tr><td colspan="5" class="p-6 text-center text-gray-500">No products found.</td></tr>`;
            return;
        }

        products.forEach(product => {
            const row = document.createElement("tr");
            row.className = "border-b";

            [product.name, product.category, `Rs. ${product.price}`, product.stock].forEach(value => {
                const cell = document.createElement("td");
                cell.className = "p-4";
                cell.textContent = value;
                row.appendChild(cell);
            });

            const actions = document.createElement("td");
            actions.className = "p-4 flex gap-4";

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.className = "text-[#380202] hover:underline";
            editButton.textContent = "Edit";
            editButton.addEventListener("click", () => editProduct(product));

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "text-red-700 hover:underline";
            deleteButton.textContent = "Delete";
            deleteButton.addEventListener("click", () => deleteProduct(product._id));

            actions.append(editButton, deleteButton);
            row.appendChild(actions);
            productList.appendChild(row);
        });
    } catch (error) {
        productList.innerHTML = `<tr><td colspan="5" class="p-6 text-center text-red-700">${escapeHtml(error.message)}</td></tr>`;
    }
}

async function loadFeedback() {
    const feedbackList = document.getElementById("feedbackList");
    if (!feedbackList) return;

    try {
        const response = await fetch("/api/feedback");
        const feedback = await response.json();
        if (!response.ok) throw new Error(feedback.message || "Unable to load feedback.");

        feedbackList.innerHTML = feedback.length === 0
            ? "No feedback has been submitted."
            : feedback.map(item => `
                <article class="border-b border-gray-200 py-4">
                    <strong>${escapeHtml(item.name)}</strong>
                    ${item.email ? `<p class="text-xs text-gray-500">${escapeHtml(item.email)}</p>` : ""}
                    <p class="mt-2">${escapeHtml(item.message)}</p>
                </article>
            `).join("");
    } catch (error) {
        feedbackList.textContent = error.message;
    }
}

// Add a new perfume
productForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const formData = new FormData(productForm);

    const method = editingProductId ? "PUT" : "POST";
    const url = editingProductId
        ? `/api/admin/products/${editingProductId}`
        : "/api/admin/products";

    try {
        const response = await fetch(url, {
            method,
            body: formData
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.message || "Unable to save product.");

        message.className = "mt-4 text-green-700";
        message.textContent = editingProductId
            ? "Perfume updated successfully."
            : "Perfume added successfully.";
        resetProductForm();
        await loadProducts();
    } catch (error) {
        message.className = "mt-4 text-red-700";
        message.textContent = error.message;
    }
});

function editProduct(product) {
    editingProductId = product._id;
    productForm.elements.name.value = product.name;
    productForm.elements.category.value = product.category;
    productForm.elements.price.value = product.price;
    productForm.elements.stock.value = product.stock;
    productForm.elements.size.value = product.size || "";
    productForm.elements.description.value = product.description || "";
    imageInput.required = false;
    submitButton.textContent = "Update Perfume";
    cancelEditButton.classList.remove("hidden");
    message.textContent = "";
    productForm.scrollIntoView({ behavior: "smooth" });
}

function resetProductForm() {
    editingProductId = null;
    productForm.reset();
    imageInput.required = true;
    submitButton.textContent = "Add Perfume to Collection";
    cancelEditButton.classList.add("hidden");
}

cancelEditButton.addEventListener("click", resetProductForm);

// Delete a perfume
async function deleteProduct(id) {
    const confirmDelete = confirm("Are you sure you want to delete this perfume?");

    if (!confirmDelete) {
        return;
    }

    try {
        const response = await fetch("/api/admin/products/" + id, {
            method: "DELETE"
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.message || "Unable to delete perfume.");

        await loadProducts();
    } catch (error) {
        alert(error.message);
    }
}

// Load products when page opens
loadProducts();
loadFeedback();

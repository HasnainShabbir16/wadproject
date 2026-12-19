
const productForm = document.getElementById("productForm");
const productList = document.getElementById("productList");
const message = document.getElementById("message");

function escapeHtml(value) {
    const element = document.createElement("span");
    element.textContent = value == null ? "" : String(value);
    return element.innerHTML;
}

// Fetch and display all perfumes
async function loadProducts() {
    const response = await fetch("/api/products");
    const products = await response.json();

    productList.innerHTML = "";

    products.forEach(product => {
        productList.innerHTML += `
            <tr class="border-b">
                <td class="p-4">${product.name}</td>
                <td class="p-4">${product.category}</td>
                <td class="p-4">Rs. ${product.price}</td>
                <td class="p-4">${product.stock}</td>
                <td class="p-4">
                    <button onclick="deleteProduct('${product._id}')"
                        class="text-red-700 hover:underline">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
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

    const response = await fetch("/api/products", {
        method: "POST",
        body: formData
    });

    if (response.ok) {
        message.textContent = "Perfume added successfully.";
        message.className = "mt-4 text-green-700";

        productForm.reset();
        loadProducts();
    } else {
        message.textContent = "Unable to add perfume.";
        message.className = "mt-4 text-red-700";
    }
});

// Delete a perfume
async function deleteProduct(id) {
    const confirmDelete = confirm("Are you sure you want to delete this perfume?");

    if (!confirmDelete) {
        return;
    }

    const response = await fetch("/api/products/" + id, {
        method: "DELETE"
    });

    if (response.ok) {
        loadProducts();
    } else {
        alert("Unable to delete perfume.");
    }
}

// Load products when page opens
loadProducts();
loadFeedback();

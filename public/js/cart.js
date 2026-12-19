
const CART_KEY = "penhaligonsCart";

// Get cart from localStorage
function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY)) || [];
}

// Save cart to localStorage
function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Add perfume to bag
document.addEventListener("click", async function(event) {
    const button = event.target.closest(".addToCartButton");

    if (!button) {
        return;
    }

    const productId = button.dataset.id;

    try {
        const response = await fetch("/api/products/" + productId);

        if (!response.ok) {
            alert("Unable to find this perfume.");
            return;
        }

        const product = await response.json();

        let cart = getCart();

        const existingItem = cart.find(item => item.id === product._id);

        if (existingItem) {
            if (existingItem.quantity >= Number(product.stock)) {
                alert("You cannot add more than the available stock.");
                return;
            }

            existingItem.quantity++;
        } else {
            if (Number(product.stock) <= 0) {
                alert("This perfume is out of stock.");
                return;
            }

            cart.push({
                id: product._id,
                name: product.name,
                category: product.category,
                image: product.image,
                size: product.size,
                price: Number(product.price),
                stock: Number(product.stock),
                quantity: 1
            });
        }

        saveCart(cart);

        alert(product.name + " added to your bag.");

    } catch (error) {
        console.log("Add to bag error:", error);
        alert("Unable to add perfume to your bag.");
    }
});

// Display bag items
function displayBag() {
    const bagItems = document.getElementById("bagItems");

    if (!bagItems) {
        return;
    }

    const cart = getCart();

    bagItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        bagItems.innerHTML = `
            <div class="text-center py-16">
                <p class="text-xl text-gray-500 mb-6">
                    Your bag is currently empty.
                </p>

                <a href="/index.html"
                   class="inline-block bg-burgundy text-white
                          px-8 py-4 tracking-widest">
                    EXPLORE PERFUMES
                </a>
            </div>
        `;

        document.getElementById("bagSubtotal").textContent = "Rs. 0";
        document.getElementById("bagTotal").textContent = "Rs. 0";

        return;
    }

    cart.forEach(item => {
        const subtotal = item.price * item.quantity;

        total += subtotal;

        bagItems.innerHTML += `
            <div class="flex flex-col sm:flex-row gap-6
                        border-b border-gray-200 pb-8">

                <!-- IMAGE -->
                <div class="w-full sm:w-40 h-40 bg-cream
                            flex items-center justify-center">

                    ${
                        item.image
                        ? `<img src="${item.image}"
                                alt="${item.name}"
                                class="w-full h-full object-contain p-4">`
                        : `<span class="text-burgundy">Perfume</span>`
                    }

                </div>

                <!-- DETAILS -->
                <div class="flex-1">

                    <h2 class="text-xl text-burgundy">
                        ${item.name}
                    </h2>

                    <p class="text-sm text-gray-500 mt-2">
                        ${item.category || ""}
                    </p>

                    <p class="text-sm mt-2">
                        Size: ${item.size || "Not specified"}
                    </p>

                    <p class="mt-3">
                        Rs. ${item.price}
                    </p>

                    <div class="flex items-center gap-4 mt-5">

                        <button onclick="changeQuantity('${item.id}', -1)"
                                class="border px-3 py-1">
                            -
                        </button>

                        <span>${item.quantity}</span>

                        <button onclick="changeQuantity('${item.id}', 1)"
                                class="border px-3 py-1">
                            +
                        </button>

                    </div>

                    <button onclick="removeFromBag('${item.id}')"
                            class="text-red-700 text-sm mt-4 hover:underline">
                        REMOVE
                    </button>

                </div>

                <!-- SUBTOTAL -->
                <div class="font-bold">
                    Rs. ${subtotal}
                </div>

            </div>
        `;
    });

    document.getElementById("bagSubtotal").textContent =
        "Rs. " + total;

    document.getElementById("bagTotal").textContent =
        "Rs. " + total;
}

// Change perfume quantity
function changeQuantity(id, amount) {
    let cart = getCart();

    const item = cart.find(item => item.id === id);

    if (!item) {
        return;
    }

    const newQuantity = item.quantity + amount;

    if (newQuantity <= 0) {
        removeFromBag(id);
        return;
    }

    if (newQuantity > item.stock) {
        alert("Only " + item.stock + " items are available.");
        return;
    }

    item.quantity = newQuantity;

    saveCart(cart);

    displayBag();
}

// Remove perfume from bag
function removeFromBag(id) {
    let cart = getCart();

    cart = cart.filter(item => item.id !== id);

    saveCart(cart);

    displayBag();
}

// Checkout button
document.addEventListener("DOMContentLoaded", function() {
    displayBag();

    const checkoutButton = document.getElementById("checkoutButton");

    if (checkoutButton) {
        checkoutButton.addEventListener("click", function() {
            const cart = getCart();

            if (cart.length === 0) {
                document.getElementById("bagMessage").textContent =
                    "Your bag is empty.";
                return;
            }

            document.getElementById("bagMessage").textContent =
                "Checkout functionality will be added next.";
        });
    }
});

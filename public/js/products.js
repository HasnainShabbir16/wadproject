
const storeProducts = document.getElementById("storeProducts");

// Load perfumes from MongoDB
async function loadStoreProducts() {
    try {
        const response = await fetch("/api/products");
        const products = await response.json();

        storeProducts.innerHTML = "";

        products.forEach(product => {
            const card = document.createElement("div");

            card.className = "text-center group";

            card.innerHTML = `
                <!-- PERFUME IMAGE -->
                <div class="relative h-80 bg-cream flex items-center justify-center overflow-hidden">

                    <img src="${product.image || ''}"
                         alt="${product.name}"
                         class="w-full h-full object-contain p-5"
                         onerror="this.style.display='none'">

                    <!-- QUICK VIEW -->
                    <a href="/product.html?id=${product._id}"
                       class="absolute bottom-0 left-1/2 -translate-x-1/2
                              bg-white border border-gray-900
                              w-4/5 py-4 text-sm tracking-wide
                              opacity-0 group-hover:opacity-100
                              transition duration-300">
                        QUICK VIEW
                    </a>
                </div>

                <!-- PERFUME DETAILS -->
                <h3 class="text-lg mt-6">
                    ${product.name}
                </h3>

                <p class="text-xs text-gray-500 mt-3">
                    ${product.category}
                </p>

                <p class="text-sm text-gray-600 mt-3">
                    ${product.description || ""}
                </p>

                <p class="mt-4">
                    Rs. ${product.price}
                </p>

                <!-- ADD TO BAG -->
                <button
                    class="addToCartButton mt-5 bg-burgundy text-white
                           px-6 py-3 text-xs tracking-widest
                           hover:bg-[#541b1b] transition"
                    data-id="${product._id}">
                    ADD TO BAG
                </button>
            `;

            storeProducts.appendChild(card);
        });

    } catch (error) {
        console.log("Error loading perfumes:", error);

        storeProducts.innerHTML = `
            <p class="text-center col-span-full text-red-700">
                Unable to load perfumes.
            </p>
        `;
    }
}

loadStoreProducts();


// Product Data
const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 1999,
        description: "High-quality wireless headphones."
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "electronics",
        price: 2499,
        description: "Track your fitness and daily activities."
    },
    {
        id: 3,
        name: "Cotton T-Shirt",
        category: "clothing",
        price: 599,
        description: "Comfortable everyday cotton t-shirt."
    },
    {
        id: 4,
        name: "Running Shoes",
        category: "clothing",
        price: 1499,
        description: "Lightweight shoes for daily running."
    },
    {
        id: 5,
        name: "JavaScript Guide",
        category: "books",
        price: 499,
        description: "Learn JavaScript from beginner to advanced."
    },
    {
        id: 6,
        name: "HTML & CSS Basics",
        category: "books",
        price: 399,
        description: "Learn the fundamentals of web development."
    }
];

// Get HTML Elements
const productContainer = document.getElementById("productContainer");
const productCount = document.getElementById("productCount");
const noResults = document.getElementById("noResults");


// Display Products
function displayProducts(data) {

    productContainer.innerHTML = "";

    if (data.length === 0) {
        noResults.style.display = "block";
        productCount.textContent = "Showing 0 products";
        return;
    }

    noResults.style.display = "none";

    data.forEach(product => {

        const productCard = document.createElement("div");

        productCard.classList.add("product-card");

        productCard.innerHTML = `
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p>Category: ${product.category}</p>
            <p class="price">₹${product.price}</p>
        `;

        productContainer.appendChild(productCard);

    });

productCount.textContent =
    `Showing ${data.length} of ${products.length} products`;}

// Initial Display
displayProducts(products);


// Get Filter Elements
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const resetButton = document.getElementById("resetButton");


function applyFilters() {

    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedCategory = categoryFilter.value;
    const selectedSort = document.getElementById("sortFilter").value;

    let filteredProducts = products.filter(product => {

        const matchesSearch =
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm);

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });


    // Sorting Logic
    if (selectedSort === "low-high") {

        filteredProducts.sort((a, b) => a.price - b.price);

    } else if (selectedSort === "high-low") {

        filteredProducts.sort((a, b) => b.price - a.price);

    }

    displayProducts(filteredProducts);
}

// Sorting Element
const sortFilter = document.getElementById("sortFilter");

// Event Listeners
searchInput.addEventListener("input", applyFilters);
categoryFilter.addEventListener("change", applyFilters);
sortFilter.addEventListener("change", applyFilters);
resetButton.addEventListener("click", () => {
    searchInput.value = "";
    categoryFilter.value = "all";
    sortFilter.value = "default";

    applyFilters();
});
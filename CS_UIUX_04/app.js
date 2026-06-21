// Mock E-commerce Catalog Database Dataset
const PRODUCT_INVENTORY = [
    {
        id: 101,
        title: "Women's Black Vest Gucci",
        brand: "gucci",
        price: 715,
        desc: "This is a wonderful black vest, which is well suited for parties and elegant dinner gatherings.",
        collection: "women"
    },
    {
        id: 102,
        title: "Red Dress Valentino",
        brand: "valentino",
        price: 1610,
        desc: "A very stylish and elegant dress for special occasions and high-profile social network events.",
        collection: "dresses"
    },
    {
        id: 103,
        title: "Shiny Dress Givenchy",
        brand: "givenchy",
        price: 540,
        desc: "A shiny luxury dress in the style of timeless fashion icons for bright parties and evening Galas.",
        collection: "dresses"
    }
];

let cartItemCount = 0;

// Initialize Content Grid Components on Page Load
document.addEventListener("DOMContentLoaded", () => {
    displayCatalogItems(PRODUCT_INVENTORY);
});

// Display Dynamic Product Cards Matrix (Visually Appealing)
function displayCatalogItems(items) {
    const gridContainer = document.getElementById("catalogGrid");
    gridContainer.innerHTML = ""; // Clear existing blocks

    if (items.length === 0) {
        gridContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: #9ca3af;">No matching luxury items found in our collection.</p>`;
        return;
    }

    items.forEach(product => {
        const cardFrame = document.createElement("div");
        cardFrame.className = "product-card";
        
        cardFrame.innerHTML = `
            <div class="img-container">
                <span class="img-fallback-label">B-Shop Look</span>
            </div>
            <h3 class="prod-title">${product.title}</h3>
            <p class="prod-desc">${product.desc}</p>
            <div class="prod-footer">
                <span class="prod-price">$ ${product.price}</span>
                <button class="btn-shop-sm" onclick="addToCartTrigger('${product.title}')">Shop Now</button>
            </div>
        `;
        gridContainer.appendChild(cardFrame);
    });
}

// Full Text Live Search Matching Engine (Searchable Tenet)
function executeSearch() {
    const searchString = document.getElementById("searchInput").value.toLowerCase().trim();
    
    const matchedProducts = PRODUCT_INVENTORY.filter(prod => {
        return prod.title.toLowerCase().includes(searchString) || 
               prod.desc.toLowerCase().includes(searchString) ||
               prod.brand.toLowerCase().includes(searchString);
    });
    
    displayCatalogItems(matchedProducts);
}

// Brand Filter Selector System (Categorized Tenet)
function filterCatalogByTag(brandTag) {
    // Sync interactive filter button states
    document.querySelectorAll(".filter-tag").forEach(tag => tag.classList.remove("active"));
    document.getElementById(`tag-${brandTag}`).classList.add("active");

    if (brandTag === "all") {
        displayCatalogItems(PRODUCT_INVENTORY);
    } else {
        const filteredArray = PRODUCT_INVENTORY.filter(prod => prod.brand === brandTag);
        displayCatalogItems(filteredArray);
    }
}

// Promo Category Action Handler
function filterCollection(collectionType) {
    let filtered;
    if (collectionType === "bestsellers") {
        filtered = PRODUCT_INVENTORY; // Fallback display simulation
    } else {
        filtered = PRODUCT_INVENTORY.filter(prod => prod.collection === collectionType || prod.brand === collectionType);
    }
    displayCatalogItems(filtered);
    
    // Smooth scroll down to view catalog entries instantly
    document.getElementById("catalogGrid").scrollIntoView({ behavior: 'smooth' });
}

// Shopping Cart Increment Action
function addToCartTrigger(productName) {
    cartItemCount++;
    document.getElementById("cartCount").innerText = cartItemCount;
    alert(`"${productName}" has been successfully appended to your shopping cart bag!`);
}

document.addEventListener("DOMContentLoaded", function () {

    const skincareGrid = document.getElementById("skincare-grid");
    const haircareGrid = document.getElementById("haircare-grid");
    const otherGrid = document.getElementById("other-grid");
    const recommendationResults =
        document.getElementById("recommendationResults");

    // SAFE WISHLIST STORAGE
    function getWishlist() {
        try {
            return JSON.parse(
                localStorage.getItem("curateWishlist") || "[]"
            );
        } catch {
            return [];
        }
    }

    // DISPLAY WISHLIST BUTTONS
    function addWishlistEvents(container) {
        if (!container) return;

        container.querySelectorAll(".wishlist-btn").forEach(button => {
            const productId = Number(button.dataset.id);

            button.innerHTML = getWishlist().includes(productId)
                ? "♥"
                : "♡";

            button.addEventListener("click", function () {
                let wishlist = getWishlist();

                if (wishlist.includes(productId)) {
                    wishlist = wishlist.filter(id => id !== productId);
                } else {
                    wishlist.push(productId);
                }

                localStorage.setItem(
                    "curateWishlist",
                    JSON.stringify(wishlist)
                );

                button.innerHTML = wishlist.includes(productId)
                    ? "♥"
                    : "♡";
            });
        });
    }

    // DISPLAY PRODUCT CARDS
    function displayProducts(productList, targetGrid) {
        if (!targetGrid) return;

        targetGrid.innerHTML = "";

        if (!productList.length) {
            targetGrid.innerHTML =
                "<p class='empty-message'>No products found.</p>";
            return;
        }

        productList.forEach(product => {
            const card = document.createElement("article");
            card.className = "product-card";

            card.innerHTML = `
                <div class="product-image-wrap">
                    <span class="product-category">
                        ${product.category}
                    </span>

                    <button
                        class="wishlist-btn"
                        data-id="${product.id}"
                        aria-label="Add to wishlist"
                        type="button"
                    >♡</button>

                    <img
                        src="${product.image}"
                        alt="${product.name}"
                        loading="lazy"
                    >
                </div>

                <div class="product-info">
                    <p class="product-brand">${product.brand || "CURATE"}</p>
                    <h3>${product.name}</h3>
                    <p class="product-description">
                        ${product.description}
                    </p>

                    <div class="product-bottom">
                        <span class="product-price">
                            ₹${product.price}
                        </span>

                        <a
                            href="${product.link}"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="buy-btn"
                        >Shop Now →</a>
                    </div>
                </div>
            `;

            targetGrid.appendChild(card);
        });

        addWishlistEvents(targetGrid);
    }

    // INITIAL COLLECTIONS
    displayProducts(
        products.filter(p => p.category === "Skin Care"),
        skincareGrid
    );

    displayProducts(
        products.filter(p => p.category === "Hair Care"),
        haircareGrid
    );

    const beautyProducts = products.filter(p =>
        ["Makeup", "Fragrance", "Body Care"].includes(p.category)
    );

    displayProducts(beautyProducts, otherGrid);

    // CATEGORY NAVIGATION
    const categoryButtons = document.querySelectorAll(".category");

    const sectionIds = {
        "Skin Care": "skincare",
        "Hair Care": "haircare",
        "Makeup": "more-beauty",
        "Fragrance": "more-beauty",
        "Body Care": "more-beauty"
    };

    categoryButtons.forEach(button => {
        button.addEventListener("click", function () {
            const category = button.dataset.category;

            if (["Makeup", "Fragrance", "Body Care"].includes(category)) {
                document.querySelectorAll(".filter-btn").forEach(btn => {
                    btn.classList.toggle(
                        "active",
                        btn.dataset.filter === category
                    );
                });

                displayProducts(
                    products.filter(p => p.category === category),
                    otherGrid
                );
            } else if (category === "Skin Care") {
                displayProducts(
                    products.filter(p => p.category === category),
                    skincareGrid
                );
            } else if (category === "Hair Care") {
                displayProducts(
                    products.filter(p => p.category === category),
                    haircareGrid
                );
            }

            document.getElementById(sectionIds[category])
                ?.scrollIntoView({ behavior: "smooth" });
        });
    });

    // BEAUTY FILTER BUTTONS
    document.querySelectorAll(".filter-btn").forEach(button => {
        button.addEventListener("click", function () {
            const filter = button.dataset.filter;

            document.querySelectorAll(".filter-btn").forEach(btn =>
                btn.classList.remove("active")
            );

            button.classList.add("active");

            const filtered = filter === "All"
                ? beautyProducts
                : beautyProducts.filter(p => p.category === filter);

            displayProducts(filtered, otherGrid);
        });
    });

    // OPEN QUIZ
    function openQuiz() {
        const quiz = document.getElementById("quizSection");

        if (quiz) {
            quiz.scrollIntoView({ behavior: "smooth" });
        }
    }

    document.getElementById("startQuiz")
        ?.addEventListener("click", openQuiz);

    document.getElementById("exploreQuiz")
        ?.addEventListener("click", openQuiz);

    // PERSONALIZED RECOMMENDATIONS
    const findMatchesButton =
        document.getElementById("findMatches");

    if (findMatchesButton) {
        findMatchesButton.addEventListener("click", function () {

            const skinType =
                document.getElementById("skinType").value;

            const hairType =
                document.getElementById("hairType").value;

            const concern =
                document.getElementById("concern").value;

            const budget =
                Number(document.getElementById("budget").value);

            if (!concern) {
                alert("Please select your concern first.");
                return;
            }

            const matchedProducts = products.filter(product => {
                const matchesBudget =
                    Number(product.price) <= budget;

                const matchesConcern =
                    product.concerns &&
                    product.concerns.includes(concern);

                if (!matchesBudget || !matchesConcern) {
                    return false;
                }

                if (product.category === "Hair Care") {
                    const types = product.hairType || ["All"];

                    return concern === "Hair Care" ||
                        concern === "Dryness" ||
                        (
                            hairType === "All" ||
                            types.includes("All") ||
                            types.includes(hairType)
                        );
                }

                if (concern === "Hair Care") {
                    return false;
                }

                const types = product.skinType || ["All"];

                return skinType === "All" ||
                    types.includes("All") ||
                    types.includes(skinType);
            });

            matchedProducts.sort(
                (a, b) => a.price - b.price
            );

            recommendationResults.innerHTML = `
                <h2>Your Curated Matches ✨</h2>
                <p>
                    ${matchedProducts.length} products match your
                    selected preferences and budget.
                </p>
            `;

            if (!matchedProducts.length) {
                recommendationResults.innerHTML += `
                    <p>No matching products found.
                    Try changing your concern or budget.</p>
                `;
                return;
            }

            const resultsGrid = document.createElement("div");
            resultsGrid.className = "product-grid";

            recommendationResults.appendChild(resultsGrid);

            displayProducts(matchedProducts, resultsGrid);

            recommendationResults.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        });
    }

    console.log("Curate website loaded successfully!");
});

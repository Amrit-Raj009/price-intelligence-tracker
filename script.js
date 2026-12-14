const searchInput = document.getElementById("searchInput");
const sortPrice = document.getElementById("sortPrice");
const nameInput = document.getElementById("productName");
const priceInput = document.getElementById("productPrice");
const addButton = document.getElementById("addProductBtn");
const productList = document.getElementById("productList");
const totalProducts = document.getElementById("totalProducts");
const averagePrice = document.getElementById("averagePrice");
const highestPrice = document.getElementById("highestPrice");
const clearAllBtn = document.getElementById("clearAllBtn");

let products =  [];

function displayProducts() {
    productList.innerHTML = "";
    //if (filteredProducts.length === 0) {
   // productList.innerHTML = "<li>No products found!</li>";
//}

    const searchText = searchInput.value.toLowerCase();

    let filteredProducts = products.filter(function(product) {
        return product.name.toLowerCase().includes(searchText);
    });

    if (sortPrice.value === "low") {
        filteredProducts.sort(function(a, b) {
            return a.price - b.price;
        });
    }

    if (sortPrice.value === "high") {
        filteredProducts.sort(function(a, b) {
            return b.price - a.price;
        });
    }
   
    filteredProducts.forEach(function(product) {

        const index = products.indexOf(product);

        const listItem = document.createElement("li");
        listItem.textContent = product.name + " - ₹" + product.price;

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {
            editProduct(product._id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteProduct(product._id);
        });

        listItem.appendChild(editButton);
        listItem.appendChild(deleteButton);

        productList.appendChild(listItem);
    });
}

clearAllBtn.addEventListener("click", async function () {

    const confirmClear = confirm(
        "Are you sure you want to delete all products?"
    );

    if (!confirmClear) return;

    try {
        const response = await fetch(
            "http://localhost:5000/api/products",
            {
                method: "DELETE"
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Failed to clear products");
        }

        alert("All products deleted successfully!");

        await getProductsFromBackend();

    } catch (error) {
        console.error("Clear All Error:", error);
        alert(error.message);
    }

});

function updateDashboard() {

    // Total number of products
    totalProducts.textContent = products.length;

    // Calculate total price
    let total = 0;

    products.forEach(function(product) {
        total = total + product.price;
    });

    // Calculate average price
    let average = 0;

    if (products.length > 0) {
        average = total / products.length;
    }

    averagePrice.textContent = "₹" + average.toFixed(2);

    // Find highest price
    let highest = 0;

    products.forEach(function(product) {
        if (product.price > highest) {
            highest = product.price;
        }
    });

    highestPrice.textContent = "₹" + highest;
}
updateDashboard();

// Display saved products when page opens


async function deleteProduct(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
        const response = await fetch(
            `http://localhost:5000/api/products/${id}`,
            {
                method: "DELETE"
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Delete failed");
        }

        alert("Product deleted successfully!");

        await getProductsFromBackend();

    } catch (error) {
        console.error("Delete Error:", error);
        alert(error.message);
    }
}


displayProducts();
searchInput.addEventListener("input", function() {
    displayProducts();
});
sortPrice.addEventListener("change", function() {
    displayProducts();
});



async function editProduct(id) {
    const product = products.find(p => p._id === id);

    if (!product) {
        alert("Product not found!");
        return;
    }

    const newName = prompt("Enter new product name:", product.name);

    if (newName === null) return;

    const newPrice = prompt("Enter new product price:", product.price);

    if (newPrice === null) return;

    if (
        newName.trim() === "" ||
        newPrice.trim() === "" ||
        !Number.isFinite(Number(newPrice)) ||
        Number(newPrice) <= 0
    ) {
        alert("Please enter a valid name and price.");
        return;
    }

    try {
        const response = await fetch(
            `http://localhost:5000/api/products/${id}`,
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: newName.trim(),
                    price: Number(newPrice)
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Update failed");
        }

        alert("Product updated successfully!");

        await getProductsFromBackend();

    } catch (error) {
        console.error("Edit Error:", error);
        alert(error.message);
    }
}



addButton.addEventListener("click", async function() {
    const name = nameInput.value.trim();
    const price = Number(priceInput.value);

    if (name === "" || priceInput.value === "" || price <= 0) {
        alert("Please enter a valid product name and price");
        return;
    }

    try {
        const response = await fetch("http://localhost:5000/api/products", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                price: price
            })
        });

        if (!response.ok) {
            throw new Error("Failed to add product");
        }

        const data = await response.json();

        console.log("Product saved in backend:", data);

        nameInput.value = "";
        priceInput.value = "";

        await getProductsFromBackend();

    } catch (error) {
        console.log("Backend Error:", error);
        alert("Could not connect to backend");
    }
});


async function getProductsFromBackend() {
    try {
        const response = await fetch("http://localhost:5000/api/products");

        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        products = data;
        displayProducts();
        updateDashboard();

    } catch (error) {
        console.log("Backend Error:", error);
    }
}

// Temporary testing



getProductsFromBackend();

require("dotenv").config();

const mongoose = require("mongoose");
const express = require("express");
const cors = require("cors");
const Product = require("./models/Product");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Temporary in-memory database
//let products = [];




// GET: Fetch all products
app.get("/api/products", async (req, res) => {
    try {
        const products = await Product.find().sort({ createdAt: -1 });

        res.status(200).json(products);

    } catch (error) {
        console.error("GET Products Error:", error);

        res.status(500).json({
            message: "Failed to fetch products"
        });
    }
});






// POST: Add a new product
app.post("/api/products", async (req, res) => {
    try {
        const { name, price } = req.body;

        if (
            typeof name !== "string" ||
            name.trim() === "" ||
            price === undefined ||
            !Number.isFinite(Number(price)) ||
            Number(price) <= 0
        ) {
            return res.status(400).json({
                message: "Valid product name and price are required"
            });
        }

        const product = await Product.create({
            name: name.trim(),
            price: Number(price)
        });

        res.status(201).json({
            message: "Product added successfully",
            product
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});


// PUT: Update a product
app.put("/api/products/:id", async (req, res) => {
    try {
        const { name, price } = req.body;

        if (
            typeof name !== "string" ||
            name.trim() === "" ||
            price === undefined ||
            !Number.isFinite(Number(price)) ||
            Number(price) <= 0
        ) {
            return res.status(400).json({
                message: "Valid product name and price are required"
            });
        }

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            {
                name: name.trim(),
                price: Number(price)
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            product
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});


// DELETE: Delete one product
app.delete("/api/products/:id", async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully",
            product
        });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});


// DELETE ALL: Remove all products
app.delete("/api/products", async (req, res) => {
    try {
        const result = await Product.deleteMany({});

        res.status(200).json({
            message: "All products deleted successfully",
            deletedCount: result.deletedCount
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Start server
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB Connection Error:", error.message);
    });

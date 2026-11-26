
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./Product.js";
import cors from "cors";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        app.listen(PORT, () => {
            console.log(`Server running at http://localhost:${PORT}`);
        });
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error.message);
    });

// CREATE PRODUCT
app.post("/products", async (req, res, next) => {
    try {
        const product = await Product.create(req.body);

        res.status(201).json({
            message: "Product created successfully",
            data: product
        });
    } catch (error) {
        next(error);
    }
});

// GET ALL PRODUCTS
app.get("/products", async (req, res, next) => {
    try {
        const products = await Product.find();

        res.status(200).json({
            count: products.length,
            data: products
        });
    } catch (error) {
        next(error);
    }
});

// GET PRODUCT BY ID
app.get("/products/:id", async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({ data: product });
    } catch (error) {
        next(error);
    }
});

// UPDATE PRODUCT
app.put("/products/:id", async (req, res, next) => {
    try {
        const product = await Product.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully",
            data: product
        });
    } catch (error) {
        next(error);
    }
});

// DELETE PRODUCT
app.delete("/products/:id", async (req, res, next) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully",
            data: product
        });
    } catch (error) {
        next(error);
    }
});

// 404 ROUTE
app.use((req, res) => {
    res.status(404).json({
        message: "Route not found"
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.log("Error:", err.message);

    res.status(500).json({
        message: "Something went wrong",
        error: err.message
    });
});

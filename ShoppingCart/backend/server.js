const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();
const PORT = 5000;

const API_URL = "https://dummyjson.com/products";

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

let cart = [];


async function getProduct(id) {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
}

app.get("/products", async (req, res) => {
    try {
        const response = await axios.get(API_URL, {
            params: { limit: 0 }
        });

        res.json(response.data.products);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch products"
        });
    }
});

app.get("/products/search", async (req, res) => {
    try {
        const response = await axios.get(
            `${API_URL}/search`,
            {
                params: {
                    q: req.query.q || "",
                    limit: 0
                }
            }
        );

        res.json(response.data.products);
    } catch (error) {
        res.status(500).json({
            message: "Search failed"
        });
    }
});

// GET product by ID
app.get("/products/:id", async (req, res) => {
    try {
        const product = await getProduct(req.params.id);
        res.json(product);
    } catch (error) {
        res.status(error.response?.status === 404 ? 404 : 500)
            .json({ message: "Product not found" });
    }
});

app.get("/cart/summary", (req, res) => {
    const totalItems = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const totalPrice = cart.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    res.json({
        totalItems,
        totalPrice: Number(totalPrice.toFixed(2))
    });
});

app.post("/cart", async (req, res) => {
    try {
        const { id, quantity = 1 } = req.body;

        if (!Number.isInteger(id) || id < 1 ||
            !Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Invalid product ID or quantity"
            });
        }

        const product = await getProduct(id);
        const existingItem = cart.find(item => item.id === id);

        const newQuantity = (existingItem?.quantity || 0)
            + quantity;

        if (newQuantity > product.stock) {
            return res.status(400).json({
                message: "Not enough stock available"
            });
        }

        if (existingItem) {
            existingItem.quantity = newQuantity;
        } else {
            cart.push({
                id: product.id,
                title: product.title,
                price: product.price,
                thumbnail: product.thumbnail,
                stock: product.stock,
                quantity
            });
        }

        res.status(201).json({
            message: "Item added to cart",
            cart
        });
    } catch (error) {
        res.status(error.response?.status === 404 ? 404 : 500)
            .json({ message: "Unable to add product" });
    }
});

// GET cart
app.get("/cart", (req, res) => {
    res.json(cart);
});

app.put("/cart/:id", (req, res) => {
    const id = Number(req.params.id);
    const { quantity } = req.body;

    const item = cart.find(item => item.id === id);

    if (!item) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

    if (!Number.isInteger(quantity) ||
        quantity < 1 || quantity > item.stock) {
        return res.status(400).json({
            message: "Invalid quantity or insufficient stock"
        });
    }

    item.quantity = quantity;

    res.json({
        message: "Quantity updated",
        cart
    });
});

app.delete("/cart/:id", (req, res) => {
    const id = Number(req.params.id);

    const item = cart.find(item => item.id === id);

    if (!item) {
        return res.status(404).json({
            message: "Item not found"
        });
    }

    cart = cart.filter(item => item.id !== id);

    res.json({
        message: "Item removed",
        cart
    });
});

app.delete("/cart", (req, res) => {
    cart = [];

    res.json({
        message: "Cart cleared",
        cart
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
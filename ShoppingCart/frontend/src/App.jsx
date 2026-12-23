import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";

import {
    addToCart,
    getCart,
    getCartSummary,
    updateQuantity,
    deleteItem,
    clearCart
} from "./services/api";

import "./App.css";

function App() {
    const [cart, setCart] = useState([]);
    const [summary, setSummary] = useState({
        totalItems: 0,
        totalPrice: 0
    });

    const [message, setMessage] = useState("");
    const [busy, setBusy] = useState(false);

    async function refreshCart() {
        const [items, totals] = await Promise.all([
            getCart(),
            getCartSummary()
        ]);

        setCart(items);
        setSummary(totals);
    }

    useEffect(() => {
        refreshCart().catch(err => {
            setMessage(err.message);
        });
    }, []);

    useEffect(() => {
        if (!message) return;

        const timer = setTimeout(() => {
            setMessage("");
        }, 3000);

        return () => clearTimeout(timer);
    }, [message]);

    async function handleAction(action, successMessage) {
        if (busy) return;

        setBusy(true);

        try {
            await action();
            await refreshCart();
            setMessage(successMessage);
        } catch (err) {
            setMessage(err.message);
        } finally {
            setBusy(false);
        }
    }

    function handleAdd(id) {
        handleAction(
            () => addToCart(id),
            "Product added to cart"
        );
    }

    function handleUpdate(id, quantity) {
        handleAction(
            () => updateQuantity(id, quantity),
            "Quantity updated"
        );
    }

    function handleDelete(id) {
        handleAction(
            () => deleteItem(id),
            "Product removed"
        );
    }

    function handleClear() {
        handleAction(
            () => clearCart(),
            "Cart cleared"
        );
    }

    return (
        <BrowserRouter>
            <Navbar cartCount={summary.totalItems} />

            {message && (
                <div className="notification" role="status">
                    {message}
                </div>
            )}

            <Routes>
                <Route
                    path="/"
                    element={<Products onAdd={handleAdd} />}
                />

                <Route
                    path="/product/:id"
                    element={<ProductDetails onAdd={handleAdd} />}
                />

                <Route
                    path="/cart"
                    element={
                        <Cart
                            cart={cart}
                            summary={summary}
                            onUpdate={handleUpdate}
                            onDelete={handleDelete}
                            onClear={handleClear}
                            busy={busy}
                        />
                    }
                />

                <Route
                    path="*"
                    element={<main className="container">Page not found</main>}
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
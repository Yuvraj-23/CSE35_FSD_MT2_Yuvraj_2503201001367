const BASE_URL = "http://localhost:5000";

async function request(endpoint, options = {}) {
    const response = await fetch(
        `${BASE_URL}${endpoint}`,
        {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...options.headers
            }
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Request failed");
    }

    return data;
}

// Product APIs
export const getProducts = () =>
    request("/products");

export const getProduct = (id) =>
    request(`/products/${id}`);

export const searchProducts = (query) =>
    request(`/products/search?q=${encodeURIComponent(query)}`);

// Cart APIs
export const addToCart = (id, quantity = 1) =>
    request("/cart", {
        method: "POST",
        body: JSON.stringify({ id, quantity })
    });

export const getCart = () =>
    request("/cart");

export const updateQuantity = (id, quantity) =>
    request(`/cart/${id}`, {
        method: "PUT",
        body: JSON.stringify({ quantity })
    });

export const deleteItem = (id) =>
    request(`/cart/${id}`, {
        method: "DELETE"
    });

export const clearCart = () =>
    request("/cart", {
        method: "DELETE"
    });

export const getCartSummary = () =>
    request("/cart/summary");
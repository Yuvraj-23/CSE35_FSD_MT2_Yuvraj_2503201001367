import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import {
    getProducts,
    searchProducts
} from "../services/api";

function Products({ onAdd }) {
    const [products, setProducts] = useState([]);
    const [query, setQuery] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        async function loadProducts() {
            setLoading(true);
            setError("");

            try {
                const data = query.trim()
                    ? await searchProducts(query.trim())
                    : await getProducts();

                if (active) setProducts(data);
            } catch (err) {
                if (active) setError(err.message);
            } finally {
                if (active) setLoading(false);
            }
        }

        const timer = setTimeout(loadProducts, 300);

        return () => {
            active = false;
            clearTimeout(timer);
        };
    }, [query]);

    return (
        <main className="container">
            <section className="hero">
                <h1>Explore Products</h1>
                <p>Find your favourite products.</p>

                <input
                    type="search"
                    placeholder="Search products..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </section>

            {loading && <p>Loading products...</p>}

            {error && <p className="error">{error}</p>}

            {!loading && !error && products.length === 0 && (
                <p>No products found.</p>
            )}

            <div className="product-grid">
                {!loading && products.map(product => (
                    <ProductCard
                        key={product.id}
                        product={product}
                        onAdd={onAdd}
                    />
                ))}
            </div>
        </main>
    );
}

export default Products;
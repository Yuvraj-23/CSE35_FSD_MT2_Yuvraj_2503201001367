import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProduct } from "../services/api";

function ProductDetails({ onAdd }) {
    const { id } = useParams();

    const [product, setProduct] = useState(null);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        setProduct(null);
        setError("");

        getProduct(id)
            .then(data => {
                if (active) setProduct(data);
            })
            .catch(err => {
                if (active) setError(err.message);
            });

        return () => {
            active = false;
        };
    }, [id]);

    if (error) {
        return <main className="container error">{error}</main>;
    }

    if (!product) {
        return <main className="container">Loading...</main>;
    }

    return (
        <main className="container">
            <Link to="/">← Back to products</Link>

            <div className="details">
                <img
                    src={product.thumbnail}
                    alt={product.title}
                />

                <div>
                    <h1>{product.title}</h1>
                    <p>{product.description}</p>

                    <p className="price">
                        ${product.price.toFixed(2)}
                    </p>

                    <p>Rating: ★ {product.rating}</p>
                    <p>Stock: {product.stock}</p>

                    <button
                        className="primary-btn"
                        disabled={product.stock === 0}
                        onClick={() => onAdd(product.id)}
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </main>
    );
}

export default ProductDetails;
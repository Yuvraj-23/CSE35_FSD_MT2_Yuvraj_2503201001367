import { Link } from "react-router-dom";

function ProductCard({ product, onAdd }) {
    return (
        <div className="product-card">
            <Link to={`/product/${product.id}`}>
                <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="product-image"
                />
            </Link>

            <div className="product-info">
                <span className="category">
                    {product.category}
                </span>

                <Link
                    to={`/product/${product.id}`}
                    className="product-title"
                >
                    {product.title}
                </Link>

                <p className="price">
                    ${product.price.toFixed(2)}
                </p>

                <p className="rating">
                    ★ {product.rating}
                </p>

                <button
                    className="primary-btn"
                    disabled={product.stock === 0}
                    onClick={() => onAdd(product.id)}
                >
                    {product.stock > 0
                        ? "Add to Cart"
                        : "Out of Stock"}
                </button>
            </div>
        </div>
    );
}

export default ProductCard;
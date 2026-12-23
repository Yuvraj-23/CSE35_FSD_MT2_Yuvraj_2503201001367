import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";

function Cart({
    cart,
    summary,
    onUpdate,
    onDelete,
    onClear,
    busy
}) {
    return (
        <main className="container">
            <h1>Shopping Cart</h1>

            {cart.length === 0 ? (
                <div className="empty-cart">
                    <p>Your cart is empty.</p>

                    <Link to="/" className="primary-btn">
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <div className="cart-layout">
                    <section>
                        {cart.map(item => (
                            <CartItem
                                key={item.id}
                                item={item}
                                onUpdate={onUpdate}
                                onDelete={onDelete}
                                busy={busy}
                            />
                        ))}
                    </section>

                    <aside className="summary">
                        <h2>Order Summary</h2>

                        <p>
                            Total items: {summary.totalItems}
                        </p>

                        <p className="price">
                            Total: ${summary.totalPrice.toFixed(2)}
                        </p>

                        <button
                            className="delete-btn"
                            disabled={busy}
                            onClick={onClear}
                        >
                            Clear Cart
                        </button>
                    </aside>
                </div>
            )}
        </main>
    );
}

export default Cart;
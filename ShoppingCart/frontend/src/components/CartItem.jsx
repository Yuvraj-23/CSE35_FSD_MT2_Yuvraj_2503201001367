function CartItem({ item, onUpdate, onDelete, busy }) {
    return (
        <div className="cart-item">
            <img src={item.thumbnail} alt={item.title} />

            <div className="cart-item-info">
                <h3>{item.title}</h3>

                <p>${item.price.toFixed(2)} each</p>

                <div className="quantity-controls">
                    <button
                        disabled={busy || item.quantity <= 1}
                        onClick={() =>
                            onUpdate(item.id, item.quantity - 1)
                        }
                    >
                        −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                        disabled={busy || item.quantity >= item.stock}
                        onClick={() =>
                            onUpdate(item.id, item.quantity + 1)
                        }
                    >
                        +
                    </button>
                </div>

                <button
                    className="delete-btn"
                    disabled={busy}
                    onClick={() => onDelete(item.id)}
                >
                    Remove
                </button>
            </div>

            <strong>
                ${(item.price * item.quantity).toFixed(2)}
            </strong>
        </div>
    );
}

export default CartItem;
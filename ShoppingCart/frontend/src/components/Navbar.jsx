import { Link, NavLink } from "react-router-dom";

function Navbar({ cartCount }) {
    return (
        <nav className="navbar">
            <Link to="/" className="logo">
                ShopCart
            </Link>

            <div className="nav-links">
                <NavLink to="/" end>
                    Products
                </NavLink>

                <NavLink to="/cart">
                    Cart
                    <span className="cart-badge">
                        {cartCount}
                    </span>
                </NavLink>
            </div>
        </nav>
    );
}

export default Navbar;
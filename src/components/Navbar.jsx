import { Link } from "react-router-dom";

import useCartStore from "../store/useCartStore";

const Navbar = () => {
  const cart = useCartStore((state) => state.cart);

  return (
    <div
      style={{
        padding: "20px",
        background: "black",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
      }}
    >
      <Link
        to="/"
        style={{ color: "white" }}
      >
        Products
      </Link>

      <Link
        to="/cart"
        style={{ color: "white" }}
      >
        Cart ({cart.length})
      </Link>
    </div>
  );
};

export default Navbar;
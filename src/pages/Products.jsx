import { useEffect } from "react";

import useCartStore from "../store/useCartStore";

const Products = () => {
  const products = useCartStore(
    (state) => state.products
  );

  const cart = useCartStore(
    (state) => state.cart
  );

  const fetchProducts = useCartStore(
    (state) => state.fetchProducts
  );

  const addToCart = useCartStore(
    (state) => state.addToCart
  );

  const removeFromCart = useCartStore(
    (state) => state.removeFromCart
  );

  useEffect(() => {
    fetchProducts();
  }, []);

  return (
    <div>
      <h1>Zustand Products</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(4,1fr)",
          gap: "20px",
        }}
      >
        {products.map((product) => {
          const checkItem = cart.find(
            (item) => item.id === product.id
          );

          return (
            <div
              key={product.id}
              style={{
                border: "1px solid gray",
                padding: "20px",
              }}
            >
              <img
                src={product.thumbnail}
                width="200"
              />

              <h3>{product.title}</h3>

              <h4>
                $
                {product.price.toFixed(2)}
              </h4>

              {checkItem ? (
                <button
                  onClick={() =>
                    removeFromCart(
                      product.id
                    )
                  }
                >
                  Remove From Cart
                </button>
              ) : (
                <button
                  onClick={() =>
                    addToCart(product)
                  }
                >
                  Add To Cart
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Products;
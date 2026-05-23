import useCartStore from "../store/useCartStore";

const CartList = () => {
  const cart = useCartStore(
    (state) => state.cart
  );

  const removeFromCart = useCartStore(
    (state) => state.removeFromCart
  );

  const updateQuantity = useCartStore(
    (state) => state.updateQuantity
  );

  const checkout = useCartStore(
    (state) => state.checkout
  );

  const totalPrice = cart.reduce(
    (total, item) => {
      return (
        total +
        item.price * item.quantity
      );
    },
    0
  );

  return (
    <div>
      <h1>Cart List</h1>

      {cart.map((item) => (
        <div
          key={item.id}
          style={{
            border: "1px solid gray",
            padding: "20px",
            marginBottom: "20px",
          }}
        >
          <img
            src={item.thumbnail}
            width="150"
          />

          <h3>{item.title}</h3>

          <h4>
            $
            {(
              item.price * item.quantity
            ).toFixed(2)}
          </h4>

          <input
            type="number"
            min="1"
            value={item.quantity}
            onChange={(e) =>
              updateQuantity(
                item.id,
                e.target.value
              )
            }
          />

          <button
            onClick={() =>
              removeFromCart(item.id)
            }
          >
            Remove
          </button>
        </div>
      ))}

      <h2>
        Total Price: $
        {totalPrice.toFixed(2)}
      </h2>

      <button onClick={checkout}>
        Checkout
      </button>
    </div>
  );
};

export default CartList;
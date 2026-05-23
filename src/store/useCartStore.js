import { create } from "zustand";

const useCartStore = create((set, get) => ({
  // PRODUCTS
  products: [],

  // CART
  cart: JSON.parse(localStorage.getItem("cart")) || [],

  // FETCH PRODUCTS
  fetchProducts: async () => {
    const res = await fetch("https://dummyjson.com/products");

    const data = await res.json();

    set({ products: data.products });
  },

  // ADD TO CART
  addToCart: (product) => {
    const cart = get().cart;

    const checkItem = cart.find(
      (item) => item.id === product.id
    );

    if (checkItem) return;

    const updatedCart = [
      ...cart,
      { ...product, quantity: 1 },
    ];

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    set({ cart: updatedCart });
  },

  // REMOVE FROM CART
  removeFromCart: (id) => {
    const cart = get().cart;

    const filteredCart = cart.filter(
      (item) => item.id !== id
    );

    localStorage.setItem(
      "cart",
      JSON.stringify(filteredCart)
    );

    set({ cart: filteredCart });
  },

  // UPDATE QUANTITY
  updateQuantity: (id, quantity) => {
    const cart = get().cart;

    const updatedCart = cart.map((item) => {
      return item.id === id
        ? {
            ...item,
            quantity:
              Number(quantity) < 1
                ? 1
                : Number(quantity),
          }
        : item;
    });

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    set({ cart: updatedCart });
  },

  // CHECKOUT
  checkout: () => {
    localStorage.removeItem("cart");

    set({ cart: [] });
  },
}));

export default useCartStore;
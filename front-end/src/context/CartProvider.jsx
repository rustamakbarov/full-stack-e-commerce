import { createContext, useState } from "react";

export const CartContext = createContext();

const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(
    localStorage.getItem("cartItems")
      ? JSON.parse(localStorage.getItem("cartItems"))
      : [],
  );

  useEffect(
    function () {
      localStorage.setItem("cartItems", JSON.stringify(cartItems));
    },
    [cartItems],
  );

  function addToCart(cartItem) {
    // setCartItems([...cartItems, cartItem]);
    setCartItems((prevCart) => [
      ...prevCart,
      { ...cartItem, quantity: cartItem.quantity ? cartItem.quantity : 1 },
    ]);
  }

  function removeFromCart(itemID) {
    const filteredCartItems = cartItems.filter((item) => {
      return item.id !== itemID;
    });

    setCartItems(filteredCartItems);
  }

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;

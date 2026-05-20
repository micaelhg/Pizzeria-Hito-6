import {createContext, useState } from "react";

export const cartContext = createContext();

const cartProvider = ({ children }) => {
    //Crea variable que almacena array de pizzas por comprar
    const [ cart, setCart] = useState([]); //Aqui no se que poner como estado inicial.

    //Calcula y retorna el valor actual del carrito
  const getTotal = () => {
    return cart.reduce((acc, item) => acc + item.price * item.count, 0);
  };

  return (
    <CartContext.Provider value={{ cart, setCart, getTotal }}>
      {children}
    </CartContext.Provider>
  );
};

export default cartProvider;
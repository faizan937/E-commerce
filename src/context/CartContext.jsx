import { createContext,useState,useContext } from "react";
const CartContext=createContext();

export function CartProvider ({children}){
    const [cart,setCart]=useState([]);
    const addtoCart=(product)=>{
        setCart([...cart,product])
    };
    const totalPrice=cart.reduce ((sum,item)=>sum+item.price,0)
    return(
         <CartContext.Provider value={{ cart, addtoCart, totalPrice }}>
      {children}
    </CartContext.Provider>
    );
}
export function useCart(){
    return useContext(CartContext);
}
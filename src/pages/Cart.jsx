import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, totalPrice } = useCart();

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          <ul>
            {cart.map((item, index) => (
              <li key={index}>{item.name} - ${item.price}</li>
            ))}
          </ul>
          <p><strong>Total:</strong> ${totalPrice}</p>
        </>
      )}
    </div>
  );
}

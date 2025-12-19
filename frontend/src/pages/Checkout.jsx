import { useCart } from "../context/CartContext";

function Checkout() {
  const { cart, getTotal } = useCart();

  return (
    <div className="container">
      <div className="form-box">
        <h1>Checkout</h1>

        {cart.length === 0 ? (
          <p>Your cart is empty</p>
        ) : (
          <>
            {cart.map((item, i) => (
              <p key={i}>
                {item.name} — ₹{item.price}
              </p>
            ))}

            <hr style={{ margin: "15px 0" }} />

            <h3>Total: ₹{getTotal()}</h3>

            <button style={{ marginTop: "15px" }}>
              Place Order
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default Checkout;

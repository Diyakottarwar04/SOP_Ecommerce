import { useNavigate } from "react-router-dom";

function Cart({ isLoggedIn }) {
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (!isLoggedIn) {
      navigate("/login");
    } else {
      navigate("/payment");
    }
  };

  return (
    <div className="container">
      <h2>Your Cart</h2>

      {/* cart items here */}

      <button onClick={handleCheckout} className="hero-btn">
        Proceed to Checkout
      </button>
    </div>
  );
}

export default Cart;

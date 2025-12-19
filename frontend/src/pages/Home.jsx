import ProductCard from "../components/ProductCard";

const products = [
  { id: 1, name: "Running Shoes", price: 999, image: "/images/shoes.jpg" },
  { id: 2, name: "T-Shirt", price: 499, image: "/images/tshirt.jpg" },
  { id: 3, name: "Watch", price: 1999, image: "/images/watch.jpg" },
  { id: 4, name: "Headphones", price: 1499, image: "/images/headphones.jpg" },
  { id: 5, name: "Backpack", price: 1299, image: "/images/bag.jpg" },
  { id: 6, name: "Sunglasses", price: 799, image: "/images/glasses.jpg" }
];

function Home() {
  return (
    <>
      <section className="hero-modern">
  <h1>Shop Smarter. Live Better.</h1>

  <p>
    Premium products, trusted quality, fast delivery — everything you need in one place.
  </p>

  <div className="hero-actions">
    <button className="hero-primary">Shop Now</button>
    <button className="hero-secondary">Explore Deals</button>
  </div>

  {/* SMALL EXTRA CONTENT INSIDE HERO */}
  <div className="hero-mini">
    <span>🚚 Fast Delivery</span>
    <span>🔒 Secure Payments</span>
    <span>⭐ 4.8 Rating</span>
  </div>
</section>


      {/* ================= FEATURED PRODUCTS ================= */}
      <section className="products-bg">
        <div className="container">
          <h2 className="section-title">Featured Products</h2>

          <div className="products-grid">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
{/* WHY SHOP WITH US */}
<section className="why-us">
  <div className="why-grid">
    <div className="why-card">
      <span>🚚</span>
      <h4>Fast Delivery</h4>
      <p>Quick & reliable shipping</p>
    </div>

    <div className="why-card">
      <span>🔒</span>
      <h4>Secure Payments</h4>
      <p>100% safe transactions</p>
    </div>

    <div className="why-card">
      <span>💰</span>
      <h4>Best Prices</h4>
      <p>Affordable & value for money</p>
    </div>

    <div className="why-card">
      <span>⭐</span>
      <h4>Trusted Quality</h4>
      <p>Top-rated products</p>
    </div>
  </div>
</section>

{/* NEWSLETTER */}
<section className="newsletter-modern">
  <h3>Get Exclusive Offers</h3>
  <p>Subscribe & never miss a deal</p>

  <div className="newsletter-form">
    <input type="email" placeholder="Enter your email" />
    <button>Subscribe</button>
  </div>
</section>

    </>
  );
}

export default Home;

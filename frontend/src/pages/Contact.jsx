function Contact() {
  return (
    <div className="container">
      <div className="form-wrapper">
        <div className="form-card">
          <h1>Contact Us</h1>

          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>

          <button>Send Message</button>

          <p className="form-footer-text">
            Support: support@ecommerce.com
          </p>
        </div>
      </div>
    </div>
  );
}

export default Contact;

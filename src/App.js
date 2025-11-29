import React, { useState } from "react"; 
import { motion } from "framer-motion";
import { 
  FaHome, FaInfoCircle, FaShoppingCart, FaEnvelope, 
  FaLeaf, FaTruck, FaCheckCircle, FaUsers,
  FaFacebookF, FaInstagram, FaTwitter 
} from "react-icons/fa";

function App() {
  const [open, setOpen] = useState(false);

  const benefits = [
    { text: "Farm-Fresh & Organic", icon: <FaLeaf size={28} color="#00838f" /> },
    { text: "Hygienic Packaging", icon: <FaCheckCircle size={28} color="#00838f" /> },
    { text: "Fast Home Delivery", icon: <FaTruck size={28} color="#00838f" /> },
    { text: "Trusted Local Farmers", icon: <FaUsers size={28} color="#00838f" /> }
  ];

  return (
    <div className="App">

      <style>{`
        body {
          margin: 0;
          font-family: 'Poppins', sans-serif;
          background: linear-gradient(135deg, #00e5ff, #e0f7fa);
          scroll-behavior: smooth;
          overflow-x: hidden;
        }

        .navbar {
          position: sticky;
          top: 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 30px;
          background: #00838f; /* Deep cyan */
          color: white;
          box-shadow: 0 4px 20px rgba(0,0,0,0.2);
          z-index: 1000;
        }

        .nav-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 22px;
          font-weight: 600;
          color: white;
        }

        .nav-logo img {
          width: 60px;
          height: 60px;
          object-fit: cover;
          border-radius: 50%;
          border: 3px solid #ffd600; /* Enhanced gold border */
          box-shadow: 0 4px 15px rgba(255,214,0,0.4); /* Gold glow effect */
          filter: drop-shadow(0 2px 8px rgba(0,0,0,0.3));
        }

        @media (max-width: 768px) {
          .nav-logo img { 
            width: 45px; 
            height: 45px;
          }
          .nav-logo { font-size: 18px; }
        }

        .nav-links { display: flex; gap: 25px; flex-wrap: wrap; }
        .nav-links a {
          color: white;
          text-decoration: none;
          font-size: 18px;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 5px;
          transition: 0.3s;
        }
        .nav-links a:hover { 
          color: #ffd600; 
          transform: scale(1.1); 
        }

        .section-title {
          font-size: 44px;
          font-weight: 700;
          text-align: center;
          color: #00838f;
          margin-bottom: 20px;
        }

        .section-text { 
          text-align: center; 
          color: #444; 
          font-size: 18px; 
          max-width: 780px; 
          margin: auto; 
          line-height: 1.7; 
        }

        .product-card {
          background: #ffffffee;
          border-radius: 20px;
          padding: 24px;
          border: 2px solid #ffd600;
          box-shadow: 0px 4px 14px rgba(0,0,0,0.12);
          transition: 0.35s ease;
        }
        .product-card:hover { 
          transform: translateY(-10px) scale(1.03); 
          box-shadow: 0px 10px 22px rgba(0,0,0,0.2); 
        }

        .contact-box {
          background: #ffffffee;
          padding: 28px;
          border-radius: 20px;
          border: 2px solid #ffd600;
          box-shadow: 0px 6px 16px rgba(0,0,0,0.15);
        }

        .input-field {
          padding: 12px;
          border-radius: 12px;
          border: 1px solid #aaa;
          font-size: 16px;
          transition: 0.3s;
        }
        .input-field:focus { 
          outline: none; 
          border-color: #00e5ff; 
          box-shadow: 0px 0px 8px rgba(0,229,255,0.4); 
        }

        .send-btn {
          background: #ffd600;
          color: #000;
          font-size: 18px;
          padding: 14px;
          border-radius: 12px;
          border: none;
          cursor: pointer;
          transition: 0.3s;
          font-weight: 600;
        }
        .send-btn:hover { 
          background: #f4c400; 
          transform: scale(1.05); 
        }

        footer {
          background: #00838f;
          color: white;
          padding: 22px;
          text-align: center;
          margin-top: 40px;
          font-size: 16px;
        }
      `}</style>

      {/* NAVBAR */}  
      <nav className="navbar">
        <div className="nav-logo">
          <img src="/Logo.jpeg" alt="FreshMilk Logo" />
          FreshMilk
        </div>
        <div className="nav-links">
          <a href="#home"> Home</a>
          <a href="#about">About Us</a>
          <a href="#products">Products</a>
          <a href="#contact"> Contact</a>
          <a href="#home" 
            style={{ 
              background: "#ffd600",
              padding: "6px 14px", 
              borderRadius: "8px", 
              fontWeight: "600",
              color: "#000"
            }}>
            <FaShoppingCart /> Order Now
          </a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="home" style={{ padding: "120px 20px", textAlign: "center" }}>
        <motion.h1 
          initial={{ opacity: 0, y: -50 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.7 }} 
          style={{ fontSize: "58px", color: "#00838f", marginBottom: "20px" }}
        >
          Fresh, Organic Milk Delivered to You
        </motion.h1>

        <p style={{ fontSize: "20px", maxWidth: "700px", margin: "auto", color: "#444" }}>
          Bringing farm freshness to your doorstep. Pure, wholesome, and healthy dairy products you can trust.
        </p>

        <motion.button
          whileHover={{ scale: 1.05 }}
          style={{
            marginTop: "30px",
            padding: "15px 30px",
            background: "#ffd600",
            color: "#000",
            border: "none",
            borderRadius: "12px",
            cursor: "pointer",
            fontSize: "18px",
            fontWeight: "600"
          }}
        >
          Order Now
        </motion.button>
      </section>

      {/* ABOUT */}
      <section 
        id="about"
        style={{
          padding: "120px 20px",
          background: "url('/farmer.jpg') center/cover no-repeat",
          position: "relative",
          color: "#fff"
        }}
      >
        <div style={{
          position: "absolute",
          top: 0, left: 0,
          width: "100%", height: "100%",
          backgroundColor: "rgba(0,131,143,0.55)",
          zIndex: 0
        }} />

        <div style={{ position: "relative", zIndex: 1, maxWidth: "800px", margin: "auto", textAlign: "center" }}>
          <h2 className="section-title" style={{ color: "#fff" }}>About Us</h2>
          <p className="section-text" style={{ color: "#e0f7fa" }}>
            At FreshMilk, we provide pure, organic farm-fresh milk directly from trusted local farmers.
            Healthy and hygienic dairy — delivered to your home every day.
          </p>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" style={{ padding: "80px 20px" }}>
        <h2 className="section-title">Our Products</h2>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "30px",
          maxWidth: "1100px",
          margin: "auto"
        }}>
          {[ 
            { name: "Fresh Cow Milk", desc: "Pure & unprocessed farm-fresh milk" },
            { name: "Ghee", desc: "Traditional hand-churned organic ghee" },
            { name: "Paneer", desc: "Soft, fresh and chemical-free paneer" },
            { name: "Curd", desc: "Creamy, homemade curd with live cultures" }
          ].map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              transition={{ duration: 0.5 }}
              className="product-card"
            >
              <h3 style={{ fontSize: "24px", color: "#00838f", fontWeight: "600" }}>{item.name}</h3>
              <p style={{ marginTop: "10px", color: "#555" }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" style={{ padding: "80px 20px", background: "#fff" }}>
        <h2 className="section-title">Why Choose FreshMilk</h2>

        <div style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "30px",
          maxWidth: "1000px",
          margin: "auto",
          justifyContent: "center"
        }}>
          {benefits.map((b, i) => (
            <motion.div 
              key={i}
              whileHover={{ scale: 1.05 }}
              style={{
                flex: "1 1 250px",
                background: "#e0f7fa",
                borderRadius: "20px",
                padding: "30px",
                textAlign: "center",
                boxShadow: "0px 4px 14px rgba(0,0,0,0.12)"
              }}
            >
              <div>{b.icon}</div>
              <h3 style={{ color: "#00838f", fontSize: "20px", marginTop: "10px" }}>{b.text}</h3>
            </motion.div>
          ))}
        </div>
      </section>

    {/* CONTACT */}
<section id="contact" style={{ padding: "80px 20px", background: "#f0f9ff" }}>
  <h2 className="section-title" style={{ color: "#00838f" }}>Contact Us</h2>

  <div 
    className="contact-box"
    style={{ 
      maxWidth: "900px", 
      margin: "40px auto 0", 
      display: "grid", 
      gridTemplateColumns: "1fr 1fr", 
      gap: "40px",
      padding: "40px",
      background: "#ffffff",
      borderRadius: "20px",
      boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
      border: "2px solid #00e5ff"
    }}
  >
    {/* Left Column: Form */}
    <form style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <input type="text" className="input-field" placeholder="Your Name" />
      <input type="email" className="input-field" placeholder="Email Address" />
      <input type="text" className="input-field" placeholder="Phone Number" />
      <textarea className="input-field" placeholder="Message" rows="6" />
      <button className="send-btn" style={{ background: "#00838f", color: "#fff" }}>Send Message</button>
    </form>

    {/* Right Column: Contact Info with cards */}
    <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <h3 style={{ fontSize: "24px", color: "#00838f", marginBottom: "10px" }}>Get in Touch</h3>

      {/* Info Cards */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "15px",
        padding: "15px 20px",
        background: "#e0f7fa",
        borderRadius: "15px",
        transition: "0.3s",
        cursor: "default"
      }}>
        <FaHome size={24} color="#00838f" />
        <p style={{ margin: 0, fontSize: "16px" }}>📍 FreshMilk Farms, Hyderabad, India</p>
      </div>

      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "15px",
        padding: "15px 20px",
        background: "#e0f7fa",
        borderRadius: "15px",
        transition: "0.3s",
        cursor: "default"
      }}>
        <FaEnvelope size={24} color="#00838f" />
        <p style={{ margin: 0, fontSize: "16px" }}>📧 support@freshmilk.com</p>
      </div>

      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "15px",
        padding: "15px 20px",
        background: "#e0f7fa",
        borderRadius: "15px",
        transition: "0.3s",
        cursor: "default"
      }}>
        
        <p style={{ margin: 0, fontSize: "16px" }}>📞 +91 98765 43210</p>
      </div>

      {/* Social Icons */}
      <div style={{ display: "flex", gap: "20px", marginTop: "15px" }}>
        <FaFacebookF size={24} style={{ cursor: "pointer", color: "#3b5998" }} />
        <FaInstagram size={24} style={{ cursor: "pointer", color: "#E1306C" }} />
        <FaTwitter size={24} style={{ cursor: "pointer", color: "#1DA1F2" }} />
      </div>
    </div>
  </div>

  {/* Responsive: stack columns on small screens */}
  <style>{`
    @media (max-width: 768px) {
      .contact-box {
        grid-template-columns: 1fr !important;
        padding: 30px;
      }
    }
  `}</style>
</section>



      {/* FOOTER */}
      <footer style={{ background: "#00838f", color: "white", padding: "50px 20px", marginTop: "50px" }}>
        {/* FOOTER GRID */}
        <div style={{
          maxWidth: "1200px",
          margin: "auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "30px",
          textAlign: "left"
        }}>

          {/* LOGO + ABOUT */}
          <div>
            <h2 style={{ fontSize: "28px", fontWeight: "700" }}>FreshMilk</h2>
            <p style={{ marginTop: "10px", lineHeight: "1.6" }}>
              Pure, organic, farm-fresh milk directly from trusted local farmers.
              Delivered fresh to your doorstep every day.
            </p>

            {/* SOCIAL ICONS */}
            <div style={{ display: "flex", gap: "15px", marginTop: "15px" }}>
              <FaFacebookF size={22} style={{ cursor: "pointer" }} />
              <FaInstagram size={22} style={{ cursor: "pointer" }} />
              <FaTwitter size={22} style={{ cursor: "pointer" }} />
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>Quick Links</h3>
            <p><a href="#home" style={{ color: "white", textDecoration: "none" }}>Home</a></p>
            <p><a href="#about" style={{ color: "white", textDecoration: "none" }}>About Us</a></p>
            <p><a href="#products" style={{ color: "white", textDecoration: "none" }}>Products</a></p>
            <p><a href="#contact" style={{ color: "white", textDecoration: "none" }}>Contact</a></p>
            <p><a href="#" style={{ color: "white", textDecoration: "none" }}>Order Now</a></p>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>Contact Info</h3>

            <p style={{ lineHeight: "1.6" }}>
              📍 FreshMilk Farms, Hyderabad, India
            </p>
            <p>📞 +91 98765 43210</p>
            <p>📧 support@freshmilk.com</p>
          </div>

          {/* NEWSLETTER */}
          <div>
            <h3 style={{ fontSize: "20px", marginBottom: "10px" }}>Subscribe</h3>
            <p>Get updates on new products and offers.</p>

            <input 
              type="email" 
              placeholder="Enter your email"
              style={{
                width: "100%",
                padding: "12px",
                borderRadius: "8px",
                border: "none",
                marginTop: "10px",
                marginBottom: "10px"
              }}
            />

            <button style={{
              width: "100%",
              padding: "12px",
              background: "#ffd600",
              border: "none",
              color: "#000",
              borderRadius: "8px",
              fontWeight: "600",
              cursor: "pointer"
            }}>
              Subscribe
            </button>
          </div>
        </div>

        {/* COPYRIGHT */}
        <div style={{ textAlign: "center", marginTop: "40px", borderTop: "1px solid rgba(255,255,255,0.3)", paddingTop: "20px" }}>
          © 2025 FreshMilk. All Rights Reserved.
        </div>
      </footer>

    </div>
  );
}

export default App;

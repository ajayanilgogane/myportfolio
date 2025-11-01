import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

const Contact = ({ darkMode, setDarkMode }) => {
  const form = useRef();
  const [isSending, setIsSending] = useState(false);

  const sendEmail = async (e) => {
    e.preventDefault();
    setIsSending(true);

    const formData = {
      name: form.current.user_name.value,
      email: form.current.user_email.value,
      subject: form.current.subject.value,
      message: form.current.message.value,
    };

    try {
      // 1️⃣ Send email via EmailJS
      await emailjs.sendForm(
        "service_d40zw8k",
        "template_ug29ptf",
        form.current,
        "HjT_rKDyZUz81Z6Fn"
      );

      // 2️⃣ Store message in backend
      const res = await fetch("http://localhost:5001/submit-query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        alert("✅ Message sent & stored successfully!");
        form.current.reset();
      } else {
        alert("❌ Failed to save query in database. Please try again.");
      }
    } catch (error) {
      console.error("Error:", error);
      alert("⚠️ Something went wrong. Try again later!");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <section
      id="contact"
      style={{
      
        //backgroundColor: "#0b0b1a",//
        color: "#ffffffff",
        padding: "60px 10%",
        minHeight: "90vh",
      }}
    >:
      <h2 style={{ fontWeight:"bold", textAlign: "center", marginBottom: "40px", fontSize: "2.5rem", color: darkMode? "#fff" :"#000000ff",}}>
        Contact Me
      </h2>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "50px",
        }}
      >
        {/* Left Side - Info */}
        <div style={{ flex: "1", minWidth: "300px" }}>
          <p style={{ fontSize: "1.1rem", marginBottom: "20px", color: darkMode? "#fff" :"#000000ff",}}>
            I’m open to collaboration, freelance opportunities, and exciting tech
            discussions. Let’s connect and build something great together!
          </p>
          <ul style={{ listStyle: "none", padding: 0, lineHeight: "2rem", color: darkMode? "#fff" :"#000000ff",}}>
            <li>
              <strong>Email:</strong> ajaygogane224@gmail.com
            </li>
            <li>
              <strong>LinkedIn:</strong>{" "}
              <a
                href="https://linkedin.com/in/ajayanilgogane"
                target="_blank"
                rel="noreferrer"
                style={{ color: "#a855f7" }}
              >
                linkedin.com/in/ajay-anil-gogane
              </a>
            </li>
            <li>
              <strong>GitHub:</strong>{" "}
              <a
                href="https://github.com/ajayanilgogane"
                target="_blank"
                rel="noreferrer"
                style={{ color: "#a855f7" }}
              >
                github.com/ajaygogane
              </a>
            </li>
          </ul>
        </div>

        {/* Right Side - Contact Form */}
        <form
          ref={form}
          onSubmit={sendEmail}
          style={{
            flex: "1",
            minWidth: "300px",
            backgroundColor: darkMode? "#ecececff":"#131025",
            padding: "30px",
            borderRadius: "10px",
            boxShadow: "0 0 20px rgba(130, 69, 236, 0.3)",
          }}
        >
          <input type="text" name="user_name" placeholder="Your Name" required style={inputStyle} />
          <input type="email" name="user_email" placeholder="Your Email" required style={inputStyle} />
          <input type="text" name="subject" placeholder="Subject" required style={inputStyle} />
          <textarea name="message" placeholder="Your Message" rows="5" required style={inputStyle}></textarea>

          <button
            type="submit"
            disabled={isSending}
            style={{
              width: "100%",
              background: "linear-gradient(90deg, #8245ec, #a855f7)",
              color: "#fff",
              padding: "12px",
              fontSize: "1rem",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              transition: "0.3s",
            }}
          >
            {isSending ? "Sending..." : "Send Message"}
          </button>
        </form>
      </div>
    </section>
  );
};

const inputStyle = {
  width: "80%",
  padding: "12px",
  marginBottom: "15px",
  backgroundColor: "#0b0b1a",
  color: "#fff",
  border: "1px solid #444",
  borderRadius: "6px",
  outline: "none",
  fontSize: "1rem",
};

export default Contact;

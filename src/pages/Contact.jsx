import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2 } from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  }

  return (
    <div className="contact-page">
      <section className="section">
        <div className="container">
          <span className="eyebrow">GET IN TOUCH</span>
          <h1 className="section-heading">
            Let's start your journey towards <span>better movement.</span>
          </h1>
          <p className="section-description">
            Have a question or want to enquire about an appointment? Send us a
            message using the form below.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-container">
          <div className="contact-info">
            <span className="eyebrow">CONTACT INFORMATION</span>
            <h2 className="section-heading">We'd love to hear from you.</h2>

            <div className="contact-info-item">
              <MapPin />
              <div>
                <h3>Our Location</h3>
                <p>Sample Address, New Delhi, India</p>
              </div>
            </div>

            <div className="contact-info-item">
              <Phone />
              <div>
                <h3>Phone Number</h3>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-info-item">
              <Mail />
              <div>
                <h3>Email Address</h3>
                <p>hello@kinetiq.example</p>
              </div>
            </div>

            <div className="contact-info-item">
              <Clock />
              <div>
                <h3>Working Hours</h3>
                <p>Monday – Saturday: 9:00 AM – 6:00 PM</p>
              </div>
            </div>

            <p className="demo-disclaimer">
              Note: KINETIQ is a fictional clinic concept. Contact details are
              sample information for this assignment.
            </p>
          </div>

          <div className="contact-form-wrapper">
            <h2>Send us a message</h2>
            <p>Fill in your details and share your enquiry.</p>

            {submitted && (
              <div className="form-success" role="status">
                <CheckCircle2 size={20} />
                Thank you! Your demo enquiry has been submitted.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Full Name *</label>
                <input
                  id="name"
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email Address *</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">Phone Number *</label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  placeholder="Enter your phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="[0-9+\-\s()]{7,20}"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="message">Your Message *</label>
                <textarea
                  id="message"
                  name="message"
                  rows="5"
                  placeholder="Tell us how we can help..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button type="submit" className="primary-button">
                Submit Enquiry <Send size={17} />
              </button>

              <p className="demo-disclaimer">
                This frontend demo does not send messages to a real clinic.
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;

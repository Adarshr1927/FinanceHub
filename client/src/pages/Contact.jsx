// Contact Page
// Contact form, company details, map placeholder and FAQs

import { useState, useEffect } from "react";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import TwitterIcon from "@mui/icons-material/Twitter";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

import FaqAccordion from "../components/FaqAccordion.jsx";
import Modal from "../components/Modal.jsx";
import api from "../services/api.js";
import "../css/Contact.css";
import "../css/PageHeader.css";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const response = await api.get("/faqs?category=contact");
        setFaqs(response.data.data);
      } catch (error) {
        console.log("Error fetching contact FAQs:", error.message);
      }
    };
    fetchFaqs();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = "Enter a valid email address";
    if (!formData.subject.trim()) newErrors.subject = "Subject is required";
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters long";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      await api.post("/contact", formData);
      setShowSuccessModal(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <section className="page-header">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Reach out with any questions or feedback.</p>
      </section>

      <section className="section">
        <div className="container contact-grid">
          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send Us a Message</h3>

            <div className="form-group">
              <label>Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="form-group">
              <label>Subject</label>
              <input type="text" name="subject" value={formData.subject} onChange={handleChange} />
              {errors.subject && <span className="error-text">{errors.subject}</span>}
            </div>

            <div className="form-group">
              <label>Message</label>
              <textarea name="message" rows="5" value={formData.message} onChange={handleChange} />
              {errors.message && <span className="error-text">{errors.message}</span>}
            </div>

            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>

          {/* Contact Details */}
          <div className="contact-details">
            <div className="contact-detail-item">
              <LocationOnIcon className="contact-icon" />
              <div>
                <h4>Our Address</h4>
                <p>123, Business Park, Gorakhpur, Uttar Pradesh, India</p>
              </div>
            </div>
            <div className="contact-detail-item">
              <PhoneIcon className="contact-icon" />
              <div>
                <h4>Phone Number</h4>
                <p>+91 9792237777</p>
              </div>
            </div>
            <div className="contact-detail-item">
              <EmailIcon className="contact-icon" />
              <div>
                <h4>Email Address</h4>
                <p>support@financehub.com</p>
              </div>
            </div>

            {/* Google Map Placeholder */}
            <div className="map-placeholder">
              <p>Google Map will be displayed here</p>
            </div>

            <div className="contact-socials">
              <a href="#" aria-label="Facebook"><FacebookIcon /></a>
              <a href="#" aria-label="Instagram"><InstagramIcon /></a>
              <a href="#" aria-label="Twitter"><TwitterIcon /></a>
              <a href="#" aria-label="LinkedIn"><LinkedInIcon /></a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section section-gray">
        <h2 className="section-title">Frequently Asked Questions</h2>
        {faqs.length > 0 ? (
          <FaqAccordion faqs={faqs} />
        ) : (
          <p className="section-subtitle">FAQs for this section will appear here.</p>
        )}
      </section>

      {/* Success Modal */}
      <Modal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Message Sent!"
      >
        <p>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
      </Modal>
    </main>
  );
};

export default Contact;

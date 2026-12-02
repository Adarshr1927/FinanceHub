import { useState, useEffect } from "react";
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import AccessTimeOutlinedIcon from "@mui/icons-material/AccessTimeOutlined";

import FaqAccordion from "../components/FaqAccordion.jsx";
import Modal from "../components/Modal.jsx";
import api from "../services/api.js";
import "../css/Contact.css";
import "../css/PageHeader.css";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [faqs, setFaqs] = useState([]);

  useEffect(() => {
    const fetchFaqs = async () => {
      try {
        const response = await api.get("/faqs?category=contact");
        setFaqs(response.data.data || []);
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
    setSubmitError("");
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      await api.post("/contact", formData);
      setShowSuccessModal(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
    } catch (error) {
      setSubmitError(
        error.response?.data?.message || "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <section className="page-header">
        <div className="page-header-inner">
          <span className="page-header-kicker">Support</span>
          <h1>Contact FinanceHub</h1>
          <p>Questions about an application, EMI schedule, or partnership? Reach out below.</p>
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send us a message</h3>
            {submitError && <div className="alert-banner alert-error">{submitError}</div>}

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
              <textarea name="message" rows="4" value={formData.message} onChange={handleChange} />
              {errors.message && <span className="error-text">{errors.message}</span>}
            </div>

            <button type="submit" className="btn-primary" disabled={submitting}>
              {submitting ? "Sending..." : "Send Message"}
            </button>
          </form>

          <div className="contact-details-card">
            <h3>Direct channels</h3>
            <p className="contact-details-intro">
              Our borrower support desk responds to inquiries within 1 business day.
            </p>

            <div className="contact-details">
              <div className="contact-detail-item">
                <div className="contact-icon-box">
                  <LocationOnOutlinedIcon fontSize="small" />
                </div>
                <div>
                  <h4>Office Address</h4>
                  <p>123, Business Park, Gorakhpur, Uttar Pradesh, India</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon-box">
                  <PhoneOutlinedIcon fontSize="small" />
                </div>
                <div>
                  <h4>Phone</h4>
                  <p className="tabular-nums">+91 97922 37777</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon-box">
                  <EmailOutlinedIcon fontSize="small" />
                </div>
                <div>
                  <h4>Email</h4>
                  <p>support@financehub.com</p>
                </div>
              </div>

              <div className="contact-detail-item">
                <div className="contact-icon-box">
                  <AccessTimeOutlinedIcon fontSize="small" />
                </div>
                <div>
                  <h4>Support Hours</h4>
                  <p>Monday – Saturday, 9:00 AM to 7:00 PM IST</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-gray">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <span className="section-eyebrow">Help Center</span>
            <h2 className="section-title section-title-center">Frequently asked questions</h2>
          </div>
          {faqs.length > 0 ? (
            <FaqAccordion faqs={faqs} />
          ) : (
            <p className="section-subtitle section-subtitle-center">
              FAQs for this section will appear here.
            </p>
          )}
        </div>
      </section>

      <Modal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Message Received"
      >
        <p>Thank you for reaching out. Our support team will respond within 24 hours.</p>
      </Modal>
    </main>
  );
};

export default Contact;

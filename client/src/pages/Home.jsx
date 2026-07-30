// Home Page
// Combines multiple sections: Hero, Loan Categories, Why Choose Us, Features,
// How It Works, EMI Preview, Testimonials, Blogs, FAQs, Newsletter

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import HeroSection from "../components/HeroSection.jsx";
import LoanCard from "../components/LoanCard.jsx";
import FeatureCard from "../components/FeatureCard.jsx";
import EmiCalculator from "../components/EmiCalculator.jsx";
import TestimonialCard from "../components/TestimonialCard.jsx";
import BlogCard from "../components/BlogCard.jsx";
import FaqAccordion from "../components/FaqAccordion.jsx";
import Loader from "../components/Loader.jsx";

import api from "../services/api.js";

// MUI Icons used for feature/loan cards
import PersonIcon from "@mui/icons-material/Person";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import SchoolIcon from "@mui/icons-material/School";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import BoltIcon from "@mui/icons-material/Bolt";
import SecurityIcon from "@mui/icons-material/Security";
import DescriptionIcon from "@mui/icons-material/Description";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

import "../css/Home.css";

const loanCategories = [
  {
    icon: <PersonIcon />,
    title: "Personal Loan",
    description: "Quick funds for weddings, travel, medical needs or any personal expense.",
    link: "/personal-loan",
  },
  {
    icon: <HomeWorkIcon />,
    title: "Home Renovation Loan",
    description: "Renovate or upgrade your home with easy, low-interest financing.",
    link: "/personal-loan",
  },
  {
    icon: <SchoolIcon />,
    title: "Education Loan",
    description: "Fund your higher education dreams with flexible repayment options.",
    link: "/personal-loan",
  },
  {
    icon: <DirectionsCarIcon />,
    title: "Vehicle Loan",
    description: "Drive home your dream vehicle with quick loan approvals.",
    link: "/personal-loan",
  },
];

const features = [
  {
    icon: <BoltIcon />,
    title: "Instant Approval",
    description: "Get your loan approved within minutes using our smart digital process.",
  },
  {
    icon: <DescriptionIcon />,
    title: "Minimal Documentation",
    description: "Just a few basic documents needed - no lengthy paperwork required.",
  },
  {
    icon: <SecurityIcon />,
    title: "100% Secure",
    description: "Your data is encrypted and completely safe with us at every step.",
  },
  {
    icon: <SupportAgentIcon />,
    title: "24x7 Support",
    description: "Our support team is always available to help answer your questions.",
  },
];

const howItWorks = [
  { step: "1", title: "Fill the Application", description: "Complete our simple online loan application form." },
  { step: "2", title: "Get Verified", description: "Our team verifies your documents digitally within hours." },
  { step: "3", title: "Get Approved", description: "Receive instant approval based on your eligibility." },
  { step: "4", title: "Receive Funds", description: "The loan amount is disbursed directly to your bank account." },
];

const Home = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch homepage data (testimonials, blogs, faqs) when the component mounts
  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [testimonialRes, blogRes, faqRes] = await Promise.all([
          api.get("/testimonials"),
          api.get("/blogs"),
          api.get("/faqs?category=general"),
        ]);

        setTestimonials(testimonialRes.data.data.slice(0, 3));
        setBlogs(blogRes.data.data.slice(0, 3));
        setFaqs(faqRes.data.data.slice(0, 5));
      } catch (error) {
        console.log("Error fetching home page data:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  return (
    <main>
      <HeroSection />

      {/* Loan Categories Section */}
      <section className="section">
        <h2 className="section-title">Explore Our Loan Categories</h2>
        <p className="section-subtitle">
          Choose from a variety of loan options designed to meet every financial need.
        </p>
        <div className="container card-grid">
          {loanCategories.map((loan) => (
            <LoanCard key={loan.title} {...loan} />
          ))}
        </div>
      </section>

      {/* Why Choose Us / Features Section */}
      <section className="section section-gray">
        <h2 className="section-title">Why Choose FinanceHub</h2>
        <p className="section-subtitle">
          We make borrowing simple, transparent and stress free for everyone.
        </p>
        <div className="container card-grid">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section">
        <h2 className="section-title">How It Works</h2>
        <p className="section-subtitle">Getting a loan with us takes just four simple steps.</p>
        <div className="container how-it-works-grid">
          {howItWorks.map((item) => (
            <div className="how-it-works-card" key={item.step}>
              <div className="how-step-number">{item.step}</div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* EMI Calculator Preview Section */}
      <section className="section section-gray">
        <h2 className="section-title">Calculate Your EMI</h2>
        <p className="section-subtitle">
          Get an instant estimate of your monthly installment before you apply.
        </p>
        <EmiCalculator />
        <div className="emi-cta">
          <Link to="/emi-calculator" className="btn-primary">
            Open Full Calculator
          </Link>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section">
        <h2 className="section-title">What Our Customers Say</h2>
        <p className="section-subtitle">Real stories from people we've helped finance their goals.</p>
        {loading ? (
          <Loader message="Loading testimonials..." />
        ) : (
          <div className="container card-grid">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial._id} testimonial={testimonial} />
            ))}
          </div>
        )}
      </section>

      {/* Latest Blogs Section */}
      <section className="section section-gray">
        <h2 className="section-title">Latest From Our Blog</h2>
        <p className="section-subtitle">Tips, guides and insights to help you manage your finances better.</p>
        {loading ? (
          <Loader message="Loading blogs..." />
        ) : (
          <div className="container card-grid">
            {blogs.map((blog) => (
              <BlogCard key={blog._id} blog={blog} />
            ))}
          </div>
        )}
        <div className="emi-cta">
          <Link to="/blog" className="btn-primary">
            View All Blogs
          </Link>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section">
        <h2 className="section-title">Frequently Asked Questions</h2>
        <p className="section-subtitle">Answers to some of the most common questions we get.</p>
        {!loading && faqs.length > 0 && <FaqAccordion faqs={faqs} />}
      </section>

      {/* Newsletter Section */}
      <section className="section newsletter-section">
        <h2>Subscribe to Our Newsletter</h2>
        <p>Get the latest finance tips and loan offers delivered to your inbox.</p>
        <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
          <input type="email" placeholder="Enter your email address" required />
          <button type="submit" className="btn-primary">Subscribe</button>
        </form>
      </section>
    </main>
  );
};

export default Home;

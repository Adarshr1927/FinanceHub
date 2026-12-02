// Home Page
// Clean editorial fintech layout with live EMI preview, structured loan categories, and real data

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

import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import HomeWorkOutlinedIcon from "@mui/icons-material/HomeWorkOutlined";
import SchoolOutlinedIcon from "@mui/icons-material/SchoolOutlined";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import BoltOutlinedIcon from "@mui/icons-material/BoltOutlined";
import SecurityOutlinedIcon from "@mui/icons-material/SecurityOutlined";
import DescriptionOutlinedIcon from "@mui/icons-material/DescriptionOutlined";
import SupportAgentOutlinedIcon from "@mui/icons-material/SupportAgentOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

import "../css/Home.css";

const loanCategories = [
  {
    icon: <PersonOutlineIcon />,
    badge: "From 10.5% p.a.",
    title: "Personal Loan",
    description: "Unsecured funds for weddings, travel, medical needs, or debt consolidation.",
    link: "/personal-loan",
  },
  {
    icon: <HomeWorkOutlinedIcon />,
    badge: "Up to ₹25L",
    title: "Home Renovation",
    description: "Upgrade or remodel your home with predictable monthly EMIs and zero collateral.",
    link: "/personal-loan",
  },
  {
    icon: <SchoolOutlinedIcon />,
    badge: "6–60 Months",
    title: "Education Loan",
    description: "Finance tuition, certifications, and academic expenses with flexible tenures.",
    link: "/personal-loan",
  },
  {
    icon: <DirectionsCarOutlinedIcon />,
    badge: "24h Disbursal",
    title: "Vehicle Loan",
    description: "Quick financing for two-wheelers or cars with transparent processing fees.",
    link: "/personal-loan",
  },
];

const features = [
  {
    icon: <BoltOutlinedIcon />,
    title: "Instant Decision Engine",
    description: "Automated eligibility checks give you a clear status and EMI estimate immediately.",
  },
  {
    icon: <DescriptionOutlinedIcon />,
    title: "Minimal Paperwork",
    description: "Digital KYC and income verification with zero physical branch visits required.",
  },
  {
    icon: <SecurityOutlinedIcon />,
    title: "Bank-Grade Security",
    description: "Bcrypt-protected credentials and signed JWT sessions keep your records private.",
  },
  {
    icon: <SupportAgentOutlinedIcon />,
    title: "Dedicated Support",
    description: "Speak with a loan specialist anytime via phone, email, or your borrower portal.",
  },
];

const howItWorks = [
  {
    step: "01",
    title: "Check Eligibility",
    description: "Estimate your borrowing limit in seconds without affecting your credit score.",
  },
  {
    step: "02",
    title: "Submit Application",
    description: "Complete the digital form with basic income and personal details.",
  },
  {
    step: "03",
    title: "Instant Review",
    description: "Receive a transparent decision with full interest and EMI breakdown.",
  },
  {
    step: "04",
    title: "Direct Disbursal",
    description: "Track verification milestones live and receive funds in your bank account.",
  },
];

const Home = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const [testimonialRes, blogRes, faqRes] = await Promise.all([
          api.get("/testimonials"),
          api.get("/blogs"),
          api.get("/faqs?category=general"),
        ]);

        setTestimonials((testimonialRes.data.data || []).slice(0, 3));
        setBlogs((blogRes.data.data || []).slice(0, 3));
        setFaqs((faqRes.data.data || []).slice(0, 5));
      } catch (error) {
        console.log("Error fetching home page data:", error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  const handleNewsletter = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail("");
  };

  return (
    <main>
      <HeroSection />

      {/* Loan Categories */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Loan Products</span>
              <h2 className="section-title">Tailored credit for every milestone</h2>
              <p className="section-subtitle">
                Flexible loan structures with clear interest rates and zero hidden prepayment surprises.
              </p>
            </div>
            <Link to="/personal-loan" className="btn-outline">
              Compare rates <ArrowForwardIcon sx={{ fontSize: 16 }} />
            </Link>
          </div>

          <div className="card-grid">
            {loanCategories.map((loan) => (
              <LoanCard key={loan.title} {...loan} />
            ))}
          </div>
        </div>
      </section>

      {/* Why FinanceHub */}
      <section className="section section-gray">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Why FinanceHub</span>
              <h2 className="section-title">Built on transparent underwriting</h2>
              <p className="section-subtitle">
                Every offer breaks down principal, total interest, and monthly EMI before you accept.
              </p>
            </div>
          </div>

          <div className="card-grid">
            {features.map((feature) => (
              <FeatureCard key={feature.title} {...feature} />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Process</span>
              <h2 className="section-title">From application to disbursal in four steps</h2>
            </div>
            <Link to="/loan-tracker" className="btn-ghost">
              Track existing application →
            </Link>
          </div>

          <div className="how-it-works-grid">
            {howItWorks.map((item) => (
              <div className="how-it-works-card" key={item.step}>
                <span className="how-step-index">{item.step}</span>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive EMI Calculator */}
      <section className="section section-gray">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <span className="section-eyebrow">Repayment Planner</span>
            <h2 className="section-title section-title-center">Calculate your monthly EMI</h2>
            <p className="section-subtitle section-subtitle-center">
              Adjust loan amount, rate, and tenure to preview exact monthly installments and total interest.
            </p>
          </div>
          <EmiCalculator />
        </div>
      </section>

      {/* Testimonials */}
      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Customer Stories</span>
              <h2 className="section-title">Trusted by borrowers nationwide</h2>
            </div>
          </div>

          {loading ? (
            <Loader message="Loading customer stories..." />
          ) : (
            <div className="card-grid-3">
              {testimonials.map((testimonial) => (
                <TestimonialCard key={testimonial._id} testimonial={testimonial} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Latest Resources */}
      <section className="section section-gray">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Financial Guides</span>
              <h2 className="section-title">Latest from FinanceHub Resources</h2>
            </div>
            <Link to="/blog" className="btn-outline">
              All articles <ArrowForwardIcon sx={{ fontSize: 16 }} />
            </Link>
          </div>

          {loading ? (
            <Loader message="Loading articles..." />
          ) : (
            <div className="card-grid-3">
              {blogs.map((blog) => (
                <BlogCard key={blog._id} blog={blog} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* FAQs */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <span className="section-eyebrow">Support</span>
            <h2 className="section-title section-title-center">Frequently asked questions</h2>
            <p className="section-subtitle section-subtitle-center">
              Clear answers about eligibility, interest rates, and application tracking.
            </p>
          </div>
          {!loading && faqs.length > 0 && <FaqAccordion faqs={faqs} />}
        </div>
      </section>

      {/* CTA + Newsletter */}
      <section className="section home-cta-wrap">
        <div className="container">
          <div className="newsletter-banner">
            <div className="newsletter-banner-copy">
              <span className="newsletter-kicker">Stay Informed</span>
              <h2>Get rate updates & practical credit guides</h2>
              <p>Monthly personal finance insights with zero spam. Unsubscribe anytime.</p>
            </div>
            <form className="newsletter-form" onSubmit={handleNewsletter}>
              <input
                type="email"
                placeholder="you@example.com"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                required
              />
              <button type="submit" className="btn-accent">
                {subscribed ? "Subscribed ✓" : "Subscribe"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;

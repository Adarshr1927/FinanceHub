// About Page
// Company introduction, mission, vision, values, team and statistics

import "../css/About.css";
import "../css/PageHeader.css";

const values = [
  { title: "Transparency", description: "No hidden charges, ever. What you see is what you pay." },
  { title: "Integrity", description: "We always act in the best interest of our customers." },
  { title: "Innovation", description: "We use technology to make lending faster and simpler." },
  { title: "Customer First", description: "Every decision we make starts with our customers' needs." },
];

const team = [
  { name: "Adarsh Srivastava", role: "Founder & CEO" },
  { name: "Sukarna Vikram", role: "Chief Financial Officer" },
  { name: "Shruti Pandey", role: "Head of Technology" },
  { name: "Vibhor Srivastava", role: "Head of Customer Experience" },
];

const stats = [
  { value: "2 Lakh+", label: "Customers Served" },
  { value: "₹500 Cr+", label: "Loans Disbursed" },
  { value: "50+", label: "Cities Covered" },
  { value: "4.8/5", label: "Average Rating" },
];

const About = () => {
  return (
    <main>
      <section className="page-header">
        <h1>About FinanceHub</h1>
        <p>Making personal finance simple, transparent and accessible for everyone.</p>
      </section>

      {/* Company Introduction */}
      <section className="section">
        <div className="container about-intro">
          <p>
            FinanceHub was founded with a simple mission - to make borrowing money as easy and
            transparent as possible. We combine modern technology with a customer-first approach
            to deliver personal loans that are fast, fair and completely paperless.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section section-gray">
        <div className="container mission-vision-grid">
          <div className="mission-card">
            <h3>Our Mission</h3>
            <p>
              To provide fast, fair and transparent access to credit for every individual,
              regardless of their financial background.
            </p>
          </div>
          <div className="mission-card">
            <h3>Our Vision</h3>
            <p>
              To become India's most trusted digital lending platform, empowering millions
              to achieve their financial goals.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <h2 className="section-title">Our Values</h2>
        <div className="container card-grid">
          {values.map((value) => (
            <div className="value-card" key={value.title}>
              <h4>{value.title}</h4>
              <p>{value.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="section section-gray">
        <h2 className="section-title">Meet Our Team</h2>
        <div className="container card-grid">
          {team.map((member) => (
            <div className="team-card" key={member.name}>
              <div className="team-avatar">{member.name.charAt(0)}</div>
              <h4>{member.name}</h4>
              <p>{member.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Statistics */}
      <section className="section stats-section">
        {stats.map((stat) => (
          <div className="stat-box" key={stat.label}>
            <h2>{stat.value}</h2>
            <p>{stat.label}</p>
          </div>
        ))}
      </section>
    </main>
  );
};

export default About;

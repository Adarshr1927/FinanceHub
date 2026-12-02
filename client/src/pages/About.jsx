import "../css/About.css";
import "../css/PageHeader.css";

const values = [
  { title: "Transparency", description: "Clear interest rates, EMI schedules, and fees upfront — zero hidden charges." },
  { title: "Integrity", description: "Responsible lending thresholds designed around sustainable repayment." },
  { title: "Speed", description: "Automated underwriting and digital verification built to save days of paperwork." },
  { title: "Customer First", description: "Dedicated support and live application tracking at every step." },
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
  { value: "4.8 / 5", label: "Average Rating" },
];

const About = () => {
  return (
    <main>
      <section className="page-header">
        <div className="page-header-inner">
          <span className="page-header-kicker">About Us</span>
          <h1>Making personal credit clear and accessible.</h1>
          <p>
            FinanceHub combines automated underwriting with human support to deliver personal loans
            that are fast, transparent, and paperless.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container mission-vision-grid">
          <div className="mission-card">
            <span className="section-eyebrow">Mission</span>
            <h3>Fair credit without friction</h3>
            <p>
              To provide fast, predictable, and transparent access to personal credit for salaried
              and self-employed individuals across India.
            </p>
          </div>
          <div className="mission-card">
            <span className="section-eyebrow">Vision</span>
            <h3>India's most trusted digital lender</h3>
            <p>
              To set the standard for honest borrower disclosures, showing total interest and true
              repayment cost before every commitment.
            </p>
          </div>
        </div>
      </section>

      <section className="section section-gray">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Principles</span>
              <h2 className="section-title">What guides every decision</h2>
            </div>
          </div>

          <div className="card-grid">
            {values.map((value) => (
              <div className="value-card" key={value.title}>
                <h4>{value.title}</h4>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header-row">
            <div>
              <span className="section-eyebrow">Leadership</span>
              <h2 className="section-title">Meet the team</h2>
            </div>
          </div>

          <div className="card-grid">
            {team.map((member) => (
              <div className="team-card" key={member.name}>
                <div className="team-avatar">
                  {member.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <h4>{member.name}</h4>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="stats-section">
            {stats.map((stat) => (
              <div className="stat-box" key={stat.label}>
                <h2 className="tabular-nums">{stat.value}</h2>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default About;

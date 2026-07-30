// Database Seeder Script
// Run this once with: node seed.js
// It fills your MongoDB database with realistic dummy data so the
// website has content to display immediately.

require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const connectDB = require("./config/db");
const User = require("./models/User");
const Blog = require("./models/Blog");
const Testimonial = require("./models/Testimonial");
const Faq = require("./models/Faq");
const LoanApplication = require("./models/LoanApplication");

const blogs = [
  {
    title: "5 Tips to Get Your Personal Loan Approved Faster",
    category: "Loans",
    summary: "Simple steps you can take today to speed up your loan approval process.",
    content:
      "Getting a personal loan approved quickly depends on a few key factors. First, make sure your credit score is healthy by paying existing dues on time. Second, keep your documents ready and updated - PAN, Aadhaar, salary slips and bank statements. Third, apply for a loan amount that matches your income level, as overly ambitious requests are more likely to be flagged for extra verification. Fourth, avoid applying to multiple lenders at once, since too many hard inquiries can lower your score. Finally, always double check your application for errors before submitting, as mismatched details are one of the most common reasons for delays.",
    author: "FinanceHub Team",
  },
  {
    title: "Understanding EMI: A Beginner's Guide",
    category: "Loans",
    summary: "Everything you need to know about how EMIs are calculated and why they matter.",
    content:
      "An Equated Monthly Installment, or EMI, is the fixed amount you pay every month towards your loan until it is fully repaid. It includes both the principal amount and the interest charged by the lender. In the early months of your loan, a larger portion of your EMI goes towards interest, while later on, more of it goes towards paying off the principal. Understanding this can help you plan prepayments strategically, since paying off part of the principal early in the loan tenure saves you more on interest overall.",
    author: "FinanceHub Team",
  },
  {
    title: "How Your Credit Score Impacts Your Interest Rate",
    category: "Credit Score",
    summary: "Learn why a higher credit score often means a lower interest rate on loans.",
    content:
      "Lenders use your credit score as one of the primary indicators of risk. A higher score signals that you have a history of repaying debts responsibly, which makes lenders more comfortable offering you a lower interest rate. On the other hand, a lower score suggests higher risk, so lenders often compensate by charging a higher rate. This is why maintaining a good credit score isn't just about loan approval - it can also save you a significant amount of money over the life of your loan.",
    author: "FinanceHub Team",
  },
  {
    title: "5 Smart Ways to Save Money Every Month",
    category: "Savings",
    summary: "Practical, easy to follow habits that can help you build your savings steadily.",
    content:
      "Building consistent savings doesn't require drastic lifestyle changes. Start by tracking your monthly expenses to understand where your money actually goes. Set up an automatic transfer to a separate savings account right after you receive your salary, so you save before you spend. Cut down on subscription services you rarely use, and try cooking at home more often instead of ordering food. Finally, set specific savings goals, such as an emergency fund covering three to six months of expenses, to stay motivated over time.",
    author: "FinanceHub Team",
  },
  {
    title: "Should You Invest or Pay Off Debt First?",
    category: "Investment",
    summary: "A practical framework to decide between investing and clearing your existing loans.",
    content:
      "This is one of the most common financial dilemmas people face. As a general rule of thumb, if your debt carries a high interest rate, above 12-15%, it usually makes more sense to pay it off first since few investments reliably beat that return. However, if your debt has a low interest rate and you have access to investment options with historically higher returns, it may make sense to invest while making minimum payments on your loan. It's also important to maintain an emergency fund before aggressively pursuing either option.",
    author: "FinanceHub Team",
  },
  {
    title: "Common Loan Application Mistakes to Avoid",
    category: "Loans",
    summary: "Avoid these frequent errors that can delay or even reject your loan application.",
    content:
      "Many loan applications get delayed or rejected due to avoidable mistakes. Providing inconsistent information across your form and documents is one of the biggest red flags for lenders. Applying for a loan amount that far exceeds your repayment capacity based on your income is another common issue. Not checking your credit report beforehand means you might be caught off guard by errors or outstanding dues you weren't aware of. Lastly, ignoring the fine print on processing fees and prepayment charges can lead to unpleasant surprises later.",
    author: "FinanceHub Team",
  },
];

const testimonials = [
  {
    customerName: "Ananya Gupta",
    designation: "Marketing Manager, Mumbai",
    message: "The entire loan process was incredibly smooth. I got my funds within 24 hours of approval!",
    rating: 5,
  },
  {
    customerName: "Vikram Singh",
    designation: "Small Business Owner, Delhi",
    message: "FinanceHub's EMI calculator helped me plan my finances perfectly before applying. Highly recommend.",
    rating: 5,
  },
  {
    customerName: "Neha Reddy",
    designation: "Software Engineer, Bangalore",
    message: "Minimal documentation and a very transparent process. No hidden charges at all.",
    rating: 4,
  },
  {
    customerName: "Karan Malhotra",
    designation: "Teacher, Pune",
    message: "Customer support was extremely helpful throughout my application. Great experience overall.",
    rating: 5,
  },
];

const faqs = [
  // General FAQs shown on the Home page
  { question: "How long does loan approval take?", answer: "Most applications are approved within 24 to 48 hours after document verification.", category: "general" },
  { question: "Is there a prepayment penalty?", answer: "No, we do not charge any prepayment penalty after the first 12 EMIs have been paid.", category: "general" },
  { question: "What documents do I need to apply?", answer: "You will need your PAN card, Aadhaar card, latest salary slips and bank statements.", category: "general" },
  { question: "Can I apply if I am self-employed?", answer: "Yes, both salaried and self-employed individuals can apply for a personal loan with us.", category: "general" },
  { question: "How is my interest rate decided?", answer: "Your interest rate depends on your credit score, income level and existing debt obligations.", category: "general" },

  // Personal Loan page specific FAQs
  { question: "What is the maximum loan amount I can get?", answer: "You can apply for a personal loan of up to ₹25,00,000 based on your eligibility.", category: "personal-loan" },
  { question: "Do I need to provide collateral?", answer: "No, our personal loans are completely unsecured and do not require any collateral or guarantor.", category: "personal-loan" },
  { question: "What is the loan tenure available?", answer: "You can choose a repayment tenure ranging from 6 months to 60 months.", category: "personal-loan" },

  // Contact page specific FAQs
  { question: "How can I contact customer support?", answer: "You can reach us via phone, email or the contact form on this page, and our team typically responds within 24 hours.", category: "contact" },
  { question: "Do you have a physical branch I can visit?", answer: "Yes, our office is located in Gorakhpur, Uttar Pradesh, and we also operate fully online across India.", category: "contact" },
];

const runSeed = async () => {
  try {
    await connectDB();

    // Clear existing data so we don't create duplicates every time we seed
    await Blog.deleteMany();
    await Testimonial.deleteMany();
    await Faq.deleteMany();
    await LoanApplication.deleteMany();
    await User.deleteMany();

    await Blog.insertMany(blogs);
    await Testimonial.insertMany(testimonials);
    await Faq.insertMany(faqs);

    // Create one dummy user with a hashed password
    const hashedPassword = await bcrypt.hash("password123", 10);
    await User.create({
      fullName: "Demo User",
      email: "demo@financehub.com",
      phone: "9876543210",
      password: hashedPassword,
    });

    // Create a couple of sample loan applications for testing the Loan Tracker page
    await LoanApplication.create([
      {
        applicationNumber: "FH20261001",
        fullName: "Rahul Kumar",
        email: "rahul@example.com",
        phone: "9876543211",
        dateOfBirth: new Date("1995-05-14"),
        occupation: "Salaried",
        monthlyIncome: 45000,
        loanAmount: 300000,
        address: "45, MG Road, Gorakhpur, Uttar Pradesh",
        status: "Approved",
      },
      {
        applicationNumber: "FH20261002",
        fullName: "Sneha Joshi",
        email: "sneha@example.com",
        phone: "9876543212",
        dateOfBirth: new Date("1992-11-02"),
        occupation: "Self Employed",
        monthlyIncome: 60000,
        loanAmount: 500000,
        address: "12, Park Street, Lucknow, Uttar Pradesh",
        status: "Under Verification",
      },
    ]);

    console.log("Database seeded successfully with dummy data!");
    process.exit();
  } catch (error) {
    console.log("Error seeding database:", error.message);
    process.exit(1);
  }
};

runSeed();

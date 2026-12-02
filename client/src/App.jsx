import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";

import Home from "./pages/Home.jsx";
import PersonalLoan from "./pages/PersonalLoan.jsx";
import EmiCalculatorPage from "./pages/EmiCalculatorPage.jsx";
import EligibilityCalculator from "./pages/EligibilityCalculator.jsx";
import CreditScore from "./pages/CreditScore.jsx";
import LoanTracker from "./pages/LoanTracker.jsx";
import Blog from "./pages/Blog.jsx";
import SingleBlog from "./pages/SingleBlog.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import ApplyLoan from "./pages/ApplyLoan.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import NotFound from "./pages/NotFound.jsx";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/personal-loan" element={<PersonalLoan />} />
        <Route path="/emi-calculator" element={<EmiCalculatorPage />} />
        <Route path="/eligibility-calculator" element={<EligibilityCalculator />} />
        <Route path="/credit-score" element={<CreditScore />} />
        <Route path="/loan-tracker" element={<LoanTracker />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<SingleBlog />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/apply-loan" element={<ApplyLoan />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;

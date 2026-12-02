import { useState, useEffect } from "react";
import BlogCard from "../components/BlogCard.jsx";
import SearchBar from "../components/SearchBar.jsx";
import Pagination from "../components/Pagination.jsx";
import Loader from "../components/Loader.jsx";
import api from "../services/api.js";
import "../css/PageHeader.css";
import "../css/Blog.css";

const categories = ["All", "Loans", "Credit Score", "Savings", "Investment"];
const BLOGS_PER_PAGE = 6;

const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/blogs?search=${encodeURIComponent(searchTerm)}`);
        setBlogs(response.data.data || []);
        setCurrentPage(1);
      } catch (error) {
        console.log("Error fetching blogs:", error.message);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(fetchBlogs, 350);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const filteredBlogs =
    activeCategory === "All" ? blogs : blogs.filter((blog) => blog.category === activeCategory);

  const totalPages = Math.ceil(filteredBlogs.length / BLOGS_PER_PAGE);
  const paginatedBlogs = filteredBlogs.slice(
    (currentPage - 1) * BLOGS_PER_PAGE,
    currentPage * BLOGS_PER_PAGE
  );

  return (
    <main>
      <section className="page-header">
        <div className="page-header-inner">
          <span className="page-header-kicker">Resources & Guides</span>
          <h1>FinanceHub Journal</h1>
          <p>Practical guides on personal loans, credit health, and repayment planning.</p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SearchBar
            value={searchTerm}
            onChange={setSearchTerm}
            placeholder="Search articles by title or keyword..."
          />

          <div className="blog-categories">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`category-chip ${
                  activeCategory === category ? "category-chip-active" : ""
                }`}
                onClick={() => {
                  setActiveCategory(category);
                  setCurrentPage(1);
                }}
              >
                {category}
              </button>
            ))}
          </div>

          {loading ? (
            <Loader message="Loading articles..." />
          ) : paginatedBlogs.length > 0 ? (
            <>
              <div className="card-grid-3">
                {paginatedBlogs.map((blog) => (
                  <BlogCard key={blog._id} blog={blog} />
                ))}
              </div>
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </>
          ) : (
            <p className="section-subtitle section-subtitle-center">
              No articles found matching your search.
            </p>
          )}
        </div>
      </section>
    </main>
  );
};

export default Blog;

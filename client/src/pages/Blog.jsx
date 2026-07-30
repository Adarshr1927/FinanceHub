// Blog Page
// Displays all blog posts with search and category filtering + pagination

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

  // Fetch blogs whenever the search term changes (debounced-ish via useEffect dependency)
  useEffect(() => {
    const fetchBlogs = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/blogs?search=${searchTerm}`);
        setBlogs(response.data.data);
        setCurrentPage(1); // reset to first page on new search
      } catch (error) {
        console.log("Error fetching blogs:", error.message);
      } finally {
        setLoading(false);
      }
    };

    // Small delay to avoid firing an API call on every single keystroke
    const timer = setTimeout(fetchBlogs, 400);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Apply category filter on the frontend (in addition to backend search)
  const filteredBlogs =
    activeCategory === "All" ? blogs : blogs.filter((blog) => blog.category === activeCategory);

  // Pagination logic
  const totalPages = Math.ceil(filteredBlogs.length / BLOGS_PER_PAGE);
  const paginatedBlogs = filteredBlogs.slice(
    (currentPage - 1) * BLOGS_PER_PAGE,
    currentPage * BLOGS_PER_PAGE
  );

  return (
    <main>
      <section className="page-header">
        <h1>Finance Blog</h1>
        <p>Practical guides and tips to help you make smarter financial decisions.</p>
      </section>

      <section className="section">
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
          placeholder="Search blogs by title or keyword..."
        />

        <div className="blog-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-chip ${activeCategory === category ? "category-chip-active" : ""}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        {loading ? (
          <Loader message="Loading blogs..." />
        ) : paginatedBlogs.length > 0 ? (
          <>
            <div className="container card-grid">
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
          <p className="section-subtitle">No blogs found matching your search.</p>
        )}
      </section>
    </main>
  );
};

export default Blog;

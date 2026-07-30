// Reusable Blog Card Component
// Used on the Home page preview and the full Blog page

import { Link } from "react-router-dom";
import "../css/BlogCard.css";

const BlogCard = ({ blog }) => {
  // Helper function to format the date nicely, e.g. "12 Jan 2026"
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  return (
    <div className="blog-card">
      <div
        className="blog-card-image"
        style={{
          backgroundImage: blog.coverImage ? `url(${blog.coverImage})` : "none",
        }}
      >
        {!blog.coverImage && <span>{blog.category}</span>}
      </div>

      <div className="blog-card-body">
        <span className="blog-card-category">{blog.category}</span>
        <h4>{blog.title}</h4>
        <p>{blog.summary}</p>

        <div className="blog-card-footer">
          <span>{formatDate(blog.createdAt)}</span>
          <Link to={`/blog/${blog._id}`} className="blog-read-more">
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;

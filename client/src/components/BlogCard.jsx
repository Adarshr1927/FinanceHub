import { Link } from "react-router-dom";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import "../css/BlogCard.css";

const BlogCard = ({ blog }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  };

  return (
    <article className="blog-card">
      {blog.coverImage ? (
        <div
          className="blog-card-image"
          style={{ backgroundImage: `url(${blog.coverImage})` }}
        />
      ) : (
        <div className="blog-card-accent-bar" />
      )}

      <div className="blog-card-body">
        <div className="blog-card-meta-top">
          <span className="blog-card-category">{blog.category}</span>
          <span className="blog-card-date">{formatDate(blog.createdAt)}</span>
        </div>
        <h4>{blog.title}</h4>
        <p>{blog.summary}</p>

        <div className="blog-card-footer">
          <span className="blog-card-author">{blog.author || "FinanceHub Editorial"}</span>
          <Link to={`/blog/${blog._id}`} className="blog-read-more">
            Read article <ArrowForwardIcon sx={{ fontSize: 15 }} />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BlogCard;

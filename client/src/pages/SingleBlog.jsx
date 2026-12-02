import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Loader from "../components/Loader.jsx";
import api from "../services/api.js";
import "../css/SingleBlog.css";

const SingleBlog = () => {
  const { id } = useParams();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchBlog = async () => {
      setLoading(true);
      try {
        const response = await api.get(`/blogs/${id}`);
        setBlog(response.data.data);
      } catch {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const formatDate = (dateString) =>
    new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  if (loading) return <Loader message="Loading article..." />;

  if (notFound || !blog) {
    return (
      <main className="section">
        <div className="container" style={{ textAlign: "center" }}>
          <p className="section-subtitle section-subtitle-center">
            Sorry, we could not find this article.
          </p>
          <Link to="/blog" className="btn-primary">
            Back to Resources
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <section className="single-blog-header">
        <div className="container single-blog-inner">
          <span className="single-blog-category">{blog.category}</span>
          <h1>{blog.title}</h1>
          <p className="single-blog-meta">
            By {blog.author || "FinanceHub Editorial"} • {formatDate(blog.createdAt)}
          </p>
        </div>
      </section>

      <section className="section single-blog-content">
        <div className="container single-blog-inner">
          <p>{blog.content}</p>

          <div className="single-blog-back">
            <Link to="/blog" className="btn-outline">
              ← Back to All Articles
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default SingleBlog;

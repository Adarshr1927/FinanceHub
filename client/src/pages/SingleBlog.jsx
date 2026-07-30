// Single Blog Page
// Shows the full content of one blog post, based on the id in the URL

import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import Loader from "../components/Loader.jsx";
import api from "../services/api.js";
import "../css/SingleBlog.css";

const SingleBlog = () => {
  // useParams() reads the ":id" part of the URL defined in App.jsx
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
      } catch (error) {
        setNotFound(true);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  };

  if (loading) return <Loader message="Loading blog post..." />;

  if (notFound) {
    return (
      <main className="section">
        <p className="section-subtitle">Sorry, we could not find this blog post.</p>
        <div style={{ textAlign: "center" }}>
          <Link to="/blog" className="btn-primary">Back to Blog</Link>
        </div>
      </main>
    );
  }

  return (
    <main>
      <section className="single-blog-header">
        <span className="single-blog-category">{blog.category}</span>
        <h1>{blog.title}</h1>
        <p className="single-blog-meta">
          By {blog.author} • {formatDate(blog.createdAt)}
        </p>
      </section>

      <section className="section single-blog-content">
        <div className="container">
          <p>{blog.content}</p>
        </div>

        <div className="single-blog-back">
          <Link to="/blog" className="btn-outline-link">← Back to All Blogs</Link>
        </div>
      </section>
    </main>
  );
};

export default SingleBlog;

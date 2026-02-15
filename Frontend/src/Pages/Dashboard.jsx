import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../../Api";

function Dashboard() {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);

  const [blogs, setBlogs] = useState([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    rating: ""
  });
  const [image, setImage] = useState(null);
  const [editId, setEditId] = useState(null);

  const fetchBlogs = async () => {
    const res = await Api.get("/blog/getBlog");
    setBlogs(res.data.data || []);
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleLogout = async () => {
    await Api.get("/user/logout");
    navigate("/login");
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    setImage(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = new FormData();
    data.append("title", formData.title);
    data.append("description", formData.description);
    data.append("rating", formData.rating);
    if (image) data.append("images", image);

    if (editId) {
      await Api.put(`/blog/updateBlog/${editId}`, data);
    } else {
      await Api.post("/blog/createBlog", data);
    }

    setFormData({ title: "", description: "", rating: "" });
    setImage(null);
    setEditId(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }

    fetchBlogs();
  };

  const handleDelete = async (id) => {
    await Api.delete(`/blog/deleteBlog/${id}`);
    fetchBlogs();
  };

  const handleEdit = (blog) => {
    setFormData({
      title: blog.title,
      description: blog.description,
      rating: blog.rating
    });
    setEditId(blog._id);
  };

  return (
    <div className="bg-light min-vh-100">

      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark shadow-sm">
        <div className="container">
          <span className="navbar-brand fw-bold">Blog Admin</span>
          <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </nav>

      <div className="container py-5">

        {/* Form Card */}
        <div className="card shadow-sm mb-5 border-0">
          <div className="card-body">
            <h5 className="card-title mb-4">
              {editId ? "Update Blog" : "Create Blog"}
            </h5>

            <form onSubmit={handleSubmit}>
              <div className="row g-3">

                <div className="col-md-6">
                  <input
                    type="text"
                    className="form-control"
                    name="title"
                    placeholder="Title"
                    value={formData.title}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-md-6">
                  <input
                    type="number"
                    className="form-control"
                    name="rating"
                    placeholder="Rating"
                    value={formData.rating}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-12">
                  <textarea
                    className="form-control"
                    name="description"
                    placeholder="Description"
                    rows="3"
                    value={formData.description}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="col-12">
                  <input
                    type="file"
                    className="form-control"
                    ref={fileInputRef}
                    onChange={handleImageChange}
                  />
                </div>

                <div className="col-12">
                  <button className="btn btn-primary">
                    {editId ? "Update Blog" : "Create Blog"}
                  </button>
                </div>

              </div>
            </form>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="row g-4">
          {blogs.length === 0 && (
            <p className="text-center text-muted">No blogs available</p>
          )}

          {blogs.map((blog) => (
            <div className="col-md-4" key={blog._id}>
              <div className="card h-100 shadow-sm border-0">
                {blog.images?.length > 0 && (
                  <img
                    src={`http://localhost:8000/${blog.images[0]}`}
                    className="card-img-top"
                    alt="blog"
                    style={{ height: "200px", objectFit: "cover" }}
                  />
                )}

                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{blog.title}</h5>
                  <p className="card-text text-muted">{blog.description}</p>
                  <p className="fw-semibold">⭐ {blog.rating}</p>

                  <div className="mt-auto d-flex gap-2">
                    <button
                      className="btn btn-warning btn-sm w-50"
                      onClick={() => handleEdit(blog)}
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-danger btn-sm w-50"
                      onClick={() => handleDelete(blog._id)}
                    >
                      Delete
                    </button>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;

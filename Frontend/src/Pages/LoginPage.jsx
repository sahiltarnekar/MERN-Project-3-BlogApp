import React from "react";
import { useForm } from "react-hook-form";
import Api from "../../Api";
import { useNavigate } from "react-router-dom";

function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const res = await Api.post("/user/login", data);

      if (res.data.success) {
        navigate("/dashboard");
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="vh-100 d-flex align-items-center justify-content-center bg-light">
      <div className="card shadow-lg border-0" style={{ width: "400px" }}>
        <div className="card-body p-4">
          <h3 className="text-center mb-4 fw-bold">Welcome Back</h3>

          <form onSubmit={handleSubmit(onSubmit)}>

            <div className="mb-3">
              <label className="form-label fw-semibold">Email</label>
              <input
                type="email"
                className={`form-control ${errors.email ? "is-invalid" : ""}`}
                {...register("email", { required: "Email is required" })}
              />
              {errors.email && (
                <div className="invalid-feedback">{errors.email.message}</div>
              )}
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Password</label>
              <input
                type="password"
                className={`form-control ${errors.password ? "is-invalid" : ""}`}
                {...register("password", { required: "Password is required" })}
              />
              {errors.password && (
                <div className="invalid-feedback">{errors.password.message}</div>
              )}
            </div>

            <button type="submit" className="btn btn-dark w-100">
              Login
            </button>

          </form>

          <div className="text-center mt-3">
            <small>
              Don’t have an account?{" "}
              <span
                className="text-primary fw-semibold"
                style={{ cursor: "pointer" }}
                onClick={() => navigate("/")}
              >
                Sign Up
              </span>
            </small>
          </div>

        </div>
      </div>
    </div>
  );
}

export default LoginPage;

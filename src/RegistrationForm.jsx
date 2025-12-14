import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { registerUser } from "./store";  // <-- your redux thunk
import { useNavigate } from "react-router-dom";


function RegistrationForm() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const submitLogics = (data) => {
    dispatch(registerUser(data));
    reset();
    navigate("/");
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Create Account</h2>

      <form
        onSubmit={handleSubmit(submitLogics)}
        className="border p-4 rounded shadow-sm bg-light"
        style={{ maxWidth: "450px", margin: "0 auto" }}
      >

        {/* NAME */}
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            className="form-control"
            placeholder="Enter name"
            {...register("name", { required: "Name is required" })}
          />
          {errors.name && (
            <span className="text-danger small">{errors.name.message}</span>
          )}
        </div>

        {/* EMAIL */}
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            placeholder="Enter email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Enter a valid email",
              },
            })}
          />
          {errors.email && (
            <span className="text-danger small">{errors.email.message}</span>
          )}
        </div>

        {/* PASSWORD */}
        <div className="mb-3">
          <label className="form-label">Password</label>
          <input
            type="password"
            className="form-control"
            placeholder="Enter password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
          />
          {errors.password && (
            <span className="text-danger small">{errors.password.message}</span>
          )}
        </div>

        {/* PHONE */}
        <div className="mb-3">
          <label className="form-label">Phone Number</label>
          <input
            type="text"
            className="form-control"
            placeholder="Enter phone number"
            {...register("phone", {
              required: "Phone number is required",
              pattern: {
                value: /^[0-9]{10}$/,
                message: "Phone number must be 10 digits",
              },
            })}
          />
          {errors.phone && (
            <span className="text-danger small">{errors.phone.message}</span>
          )}
        </div>

        {/* ADDRESS */}
        <div className="mb-3">
          <label className="form-label">Address</label>
          <textarea
            className="form-control"
            placeholder="Enter address"
            {...register("address", {
              required: "Address is required",
              minLength: {
                value: 10,
                message: "Address must be at least 10 characters",
              },
            })}
          ></textarea>
          {errors.address && (
            <span className="text-danger small">{errors.address.message}</span>
          )}
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Register
        </button>
      </form>
    </div>
  );
}

export default RegistrationForm;

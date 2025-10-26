import axios from "axios";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser } from "../utils/userSlice";
import { Navigate, useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");

  const [error, setError] = useState(null);

  const [isLoginForm, setIsLoginForm] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const user = useSelector((store) => store.user);

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        { emailId: email, password: password },
        { withCredentials: true }
      );

      dispatch(addUser(res?.data?.data));

      return navigate("/");
    } catch (error) {
      setError(error?.response?.data || "Something went wrong");
    }
  };

  const handleSignup = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/signup",
        {
          firstName,
          lastName,
          emailId: email,
          password,
        },
        { withCredentials: true }
      );
      console.log(res);
      dispatch(addUser(res?.data?.data));
      return navigate("/profile");
    } catch (err) {
      setError(err?.response?.data || "Something went wrong");
    }
  };

  if (user) {
    return <Navigate to="/" replace />;
  }
  return (
    // <div className="flex justify-center">
    <div className="card bg-base-200 w-96 shadow-sm mx-auto my-15">
      <div className="card-body ">
        <h2 className="card-title mb-3 justify-center">
          {isLoginForm ? "Login" : "SignUp"}
        </h2>
        {!isLoginForm && (
          <>
            <div>
              <label className="text-left font-medium">First Name</label>
              <input
                type="text"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="First Name"
                className="input mb-3 mt-1"
              />
            </div>
            <div>
              <label className="text-left font-medium">Last Name</label>
              <input
                type="text"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                placeholder="Email"
                className="input mb-3 mt-1"
              />
            </div>
          </>
        )}
        <div>
          <label className="text-left font-medium">Email</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            className="input mb-3 mt-1"
          />
        </div>
        <div>
          <label className="text-left font-medium">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password"
            className="input mb-3 mt-1"
          />
        </div>
        <p
          className="cursor-pointer mb-1"
          onClick={() => setIsLoginForm(!isLoginForm)}
        >
          {isLoginForm
            ? "New User? SignUp here"
            : "Already existing User? Login here"}
        </p>
        {error && <p className="text-red-500">{error}</p>}
        <div className="card-actions flex justify-center">
          <button
            className="btn btn-primary"
            onClick={() => (isLoginForm ? handleLogin() : handleSignup())}
          >
            {isLoginForm ? "Login" : "SignUp"}
          </button>
        </div>
      </div>
    </div>
    // </div>
  );
};

export default Login;

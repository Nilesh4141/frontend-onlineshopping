import React, { useState } from "react";
import {useNavigate} from 'react-router-dom'
function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [answer, setAnswer] = useState("");
  const [showPassword, setShowPassword] = useState(false);
 let navigate = useNavigate()
  const handleSubmit = (e) => {
    e.preventDefault();

    if (password.length < 6) {
      alert("Password must be at least 6 characters long.");
      return;
    }

    const user = { name, email, password, address, phone, answer };
    fetch('https://backend-hj66.onrender.com/auth/register', {
      method: 'post',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify(user)
    }).then((res1) => {
      res1.json().then((res2) => {
        console.log(res2)
        navigate('/signin')
      })
    })

    // Reset all fields
    setName("");
    setEmail("");
    setPassword("");
    setAddress("");
    setPhone("");
    setAnswer("");
  };

  return (
    <div className="container mt-5 text-center">
      <h2 className="text-center mb-4">User Form</h2>
      <form className="p-4 shadow rounded bg-light w-50 mx-auto d-block" onSubmit={handleSubmit}>

        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <input
            type="email"
            className="form-control"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="mb-3 input-group">
          <input
            type={showPassword ? "text" : "password"}
            className="form-control"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <div className="mb-3">
          <textarea
            className="form-control"
            placeholder="Enter your address"
            rows="2"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          ></textarea>
        </div>

        <div className="mb-3">
          <input
            type="tel"
            className="form-control"
            placeholder="Enter your phone number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            pattern="[0-9]{10}"
            title="Enter a valid 10-digit phone number"
          />
        </div>

        <div className="mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter your favourite sport name?"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Submit
        </button>
      </form>
    </div>
  );
}

export default Signup;

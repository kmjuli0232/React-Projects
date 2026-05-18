import { useState } from "react";

import { useNavigate } from "react-router-dom";

function Loginform() {
  // navigation
  const navigate = useNavigate();

  // create state
  const [loginValue, setLoginValue] = useState({
    email: "",
    password: "",
  });

  // handle change

  const changeValue = (e) => {
    setLoginValue({
      ...loginValue,
      [e.target.name]: e.target.value,
    });
  };

  // submitValue

  const submitInfo = (e) => {
    e.preventDefault();
    // get data localStorage
    const showData = JSON.parse(localStorage.getItem("input"));

    // check email and password

    if (
      loginValue.email === showData.email &&
      loginValue.password === showData.password
    ) {
      alert("Login Successful");

      // open deshboard
      navigate("/dashboard");
    } else {
      alert("Invalid Email or Password");
    }
  };

  return (
    <>
      <form onSubmit={submitInfo}>
        <input
          type="email"
          placeholder="Enter Email"
          name="email"
          onChange={changeValue}
        />
        <br />
        <br />

        <input
          type="password"
          placeholder="Enter password"
          name="password"
          onChange={changeValue}
        />
        <br />
        <br />

        <button>Login</button>
      </form>
    </>
  );
}

export default Loginform;

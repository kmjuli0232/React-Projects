import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// create component
function Registrationform() {
  // create state
  const navigate = useNavigate()
  const [formData, setformData] = useState({
    name: "",
    email: "",
    password: "",
  });

  // handleChange function
  const updateValues = (e) => {
    setformData({ ...formData, [e.target.name]: e.target.value });

    console.log(formData);
  };

//   submitValue
  const submitValue = (e) => {
  e.preventDefault();

//  localstroge part
  localStorage.setItem("input",JSON.stringify(formData));
  
  alert("Registration Successful")
  navigate("/login")

  console.log(formData);

  };

 

  return (
    <>
      <form onSubmit={submitValue}>
        <h1>RegisterForm</h1>
        <input
          type="text"
          placeholder="Enter name"
          name="name"
       onChange={updateValues}
        />
        <br />

        <input
          type="email"
          placeholder="Enter email"
          name="email"
        onChange={updateValues}
        />
        <br />

        <input
          type="password"
          placeholder="Enter password"
          name="password"
          onChange={updateValues}
        />
        <br />

        <button>submitData</button>
      </form>
    </>
  );
}

export default Registrationform;

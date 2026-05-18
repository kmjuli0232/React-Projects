import React from "react";
export const Contact =()=>{
    return (
      <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="card p-4 shadow" style={{ width: "300px" }}>
          <h2 className="text-center mb-3">Contact Us</h2>

          <input
            className="form-control mb-2"
            type="text"
            placeholder="Your Name"
          />
          <input
            className="form-control mb-2"
            type="email"
            placeholder="Your Email"
          />
          <textarea
            className="form-control mb-3"
            placeholder="Message"
          ></textarea>

          <button className="btn btn-success w-100">Send</button>
        </div>
      </div>
    );
}
import React from "react";
export const About = ()=>{
    return (
      <div className="container mt-5">
        <div className="text-center">
          <h1>About Us</h1>
          <p className="text-muted">
            We build simple and modern web applications
          </p>
        </div>

        <div className="row mt-4">
          <div className="col-md-6">
            <h3>Who We Are</h3>
            <p>
              We are a team of developers who love creating responsive and
              user-friendly websites.
            </p>
          </div>

          <div className="col-md-6">
            <h3>Our Mission</h3>
            <p>
              To build high-quality web apps with modern UI and great user
              experience.
            </p>
          </div>
        </div>

        <div className="text-center mt-4">
          <button className="btn btn-primary">Contact Us</button>
        </div>
      </div>
    );
}
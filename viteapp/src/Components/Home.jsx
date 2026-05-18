import React from "react";
export const Home=()=>{
    return (
      <div className="container d-flex justify-content-center align-items-center vh-100">
        <div className="card p-4 text-center shadow">
          <h1 className="mb-3">Welcome Home</h1>
          <p className="text-muted">This is my React app</p>
          <button className="btn btn-primary">Click Me</button>
        </div>
      </div>
    );
}
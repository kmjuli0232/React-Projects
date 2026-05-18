import React from 'react'

const Dashboard = () => {
    const data = JSON.parse(localStorage.getItem("input"))
  return (
    <div>
      <h1>Welcome to deshboard</h1>
      <h2>{data.name}</h2>
      <h2>{data.email}</h2>
      <h2>{data.password}</h2>
      <p>login successful</p>
    </div>
  );
}

export default Dashboard














// function Dashboard(){
//     return(
//         <>
        // <h1>Welcome to deshboard</h1>
        // <p>login successful</p>
        
//         </>
//     );
// };

// export default Dashboard;
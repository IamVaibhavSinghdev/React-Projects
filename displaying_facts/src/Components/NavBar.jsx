import React from 'react';


function NavBar() {

    const arr = ['Home', 'Z900', 'BMW1250', 'Dominar400'];

    
    return (
  <div className="navbar" direction="row"> 
    <ul> 
        {arr.map((item, index) => (
            <li key={index}>{item}</li>
        ))}
    </ul>
  </div>

    );
}

export default NavBar;
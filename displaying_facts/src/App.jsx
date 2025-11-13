import React from 'react';
import './App.css'

import bg from './src/assets/Background.webp';

function App() {

  const Bgi = <img src={bg} />
  return (
<div>
  <h1>Click on Bike to get it specs</h1>
 {Bgi}

 
</div>
  );
}
export default App

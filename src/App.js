import React from "react";
import Card from "./Card";

const generateRandom = () => Math.floor(Math.random() * 100) + 1;

function App() {
  const numbers = [
    generateRandom(),
    generateRandom(),
    generateRandom(),
  ];

  return (
    <div className="app">
      <h1>Task: Add Three Card Elements</h1>

      {numbers.map((num, index) => (
        <Card key={index} number={num} />
      ))}
    </div>
  );
}

export default App;


//import React from 'react';
//import Card from './Card';

//const random  = () => Math.floor(Math.random() * 100) + 1;

//function App() {
//  return (
//    <div>
//      <h1>Task: Add Three Card elements</h1>
//      <Card number={random } />
//      <Card number={random } />
//      <Card number={random } />
//    </div>
//  );
//}

//export default App;

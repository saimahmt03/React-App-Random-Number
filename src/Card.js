import React from "react";

function Card({ number }) {
  const status = number >= 50 ? "High" : "Low";

  return (
    <div className="card">
      <h2>This card's value is {number}</h2>
      <p>
        This card is: <strong>{status}</strong>
      </p>
    </div>
  );
}

export default Card;

//function Card({ number }) {
//  return (
//    <div className="card">
//      <h2>This card's value is {number}</h2>
//      <p>
//        This card is: <strong>{number >= 50 ? "High" : "Low"}</strong>
//      </p>
//    </div>
//  );
//}

//function Card({ number }) {
//
//    let level;
//
//    if(number > 50){
//        level = "high";
//    } else {
//        level = "low";
//    }
//
//    return (
//        <div className="card">
//            <h2>{number}</h2>
//            <p>{level}</p>
//        </div>
//    );
//}

//export default Card;
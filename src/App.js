import React from "react";
import UserInfo from "./UserInfo";

function App() {
  const name = "LEZON DA PROD";
  const age = 25;

  return (
    <div>
      <h1> Thông tin User </h1>
      <UserInfo name={name} age={age} />
    </div>
  );
}

export default App;

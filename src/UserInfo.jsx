import React from "react";

function UserInfo(props) {
  return (
    <div>
      <p>Họ tên: {props.name}</p>
      <p>Tuổi: {props.age}</p>
    </div>
  );
}

export default UserInfo;

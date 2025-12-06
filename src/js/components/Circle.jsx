import React from "react";

const Circle = (props) => {
  const isOn = props.color === props.currentColor;
  return (
    <div
      onClick={props.onClick}
      style={{
        width: "100px",
        height: "100px",
        borderRadius: "50%",
        backgroundColor: props.color,
        filter: isOn ? `drop-shadow(0 0 30px ${props.color})` : "none",
      }}
    ></div>
  );
};

export default Circle;

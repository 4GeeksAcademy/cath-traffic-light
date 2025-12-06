import React from "react";
import { useState } from "react";
import Circle from "./Circle";

const TrafficLight = () => {
  const [color, setColor] = useState(null);

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "black",
              width: "30px",
              height: "100px",
            }}
          ></div>

          <div
            style={{
              backgroundColor: "black",
              padding: "20px",
              borderRadius: "15px",
              width: "140px",
              flexDirection: "column",
            }}
          >
            <Circle
              color="red"
              currentColor={color}
              onClick={() => setColor("red")}
            />
            <Circle
              color="orange"
              currentColor={color}
              onClick={() => setColor("orange")}
            />
            <Circle
              color="green"
              currentColor={color}
              onClick={() => setColor("green")}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrafficLight;

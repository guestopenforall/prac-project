import React from "react";

const InteractiveComponent = () => {

  const avg_3 = (x: number, y: number, z: number): number => {
    return (x + y + z) / 3;
  };
  return (
    <>
      <div className="text-center border m-10">
        <div className="text-blue-700 text-2xl">InteractiveComponent</div>
        <div className="text-center text-green-700 text-2xl">
           {avg_3(1, 1, 1)}
        </div>
      </div>
    </>
  );
};

export default InteractiveComponent;

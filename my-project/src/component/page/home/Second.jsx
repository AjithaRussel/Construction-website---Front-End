import React from "react";
import Third from "./Third";

const Second = ({user}) => {
  return (
    <>
      <div>Second</div>
      <Third user={user} />
    </>
  );
};

export default Second;

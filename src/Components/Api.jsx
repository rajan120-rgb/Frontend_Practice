import React, { useState } from "react";

const Api = () => {
    const [data, setData] = useState(0);
  const Api = async () => {
    try {
      const URL = ""
      const response = await fetch(URL);
      const data = response.json();
      console.log(data)
      setData({

      })
    } catch (error) {
        console.log("Error found in api.");
    }
  };
  return (
    <div>
      <h1>Hi Suman</h1>
      {/* <button onClick={()=>{setData(data+1)}}>Click</button>
      <button onClick={()=>{setData(0)  }}>Reset</button> */}

    </div>
  );
};

export default Api;

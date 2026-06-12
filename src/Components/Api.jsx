import { useEffect, useState } from "react";

const Api = () => {
  const [show, setShow] = useState(false);

  const api = async () => {
    try {
      const URL = "http://localhost:8000/api/test";
      const response = await fetch(URL);
      const data = await response.json();
      console.log(data);
      setShow({
        message:data.message,
      })
    } catch (error) {
      console.log("Error found");
    }
  };
    useEffect(()=>{
api();
    },[])
  return (
    <div>
      <h1>{show.message} </h1>
    </div>
  );
};

export default Api;

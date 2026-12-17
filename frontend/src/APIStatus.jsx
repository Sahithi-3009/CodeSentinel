
import { useEffect, useState } from "react";

function APIStatus() {

  const [message, setMessage] = useState("Connecting...");

  useEffect(() => {

    fetch("http://127.0.0.1:8000/api/")
      .then((response) => response.json())
      .then((data) => {
        setMessage(data.message);
      })
      .catch((error) => {
        setMessage("Connection failed!");
        console.log(error);
      });

  }, []);

  return (
    <div>
      <h2>Backend Connection</h2>
      <p>{message}</p>
    </div>
  );
}

export default APIStatus;

import React, { useState } from "react";
import "./styles.css";

export default function App() {
  const [message, setMessage] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const maxLength = 60;

  return (
    <div className="App">
      <div className="status-update">
        <h1>Super Short Status!</h1>
        <form>
          <label htmlFor="status">
            Tell us how you are doing in 60 characters or less!
          </label>
          <textarea 
            id="status"
            className={message.length > maxLenght ? "too-long" : ""}
            placeholder="I'm crushing it!" 
            value={message} 
            onChange={(e) => setMessage(e.target.value)} 
          />
          <button disabled={message.length > maxLenght} type="submit">Tell the world! </button>
        </form>
      </div>
    </div>
  );
}

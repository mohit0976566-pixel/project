import { useState } from "react";

function TextDisplay() {

  const [text, setText] = useState("");

  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <div>
      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={handleChange}
      />

      <p>You typed → {text}</p>
    </div>
  );
}

export default TextDisplay;
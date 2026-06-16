import { useRef, useState } from "react";

function RefVsState() {
  console.log("Component Rendered");

  const [stateInput, setStateInput] = useState("");
  const refInput = useRef(null);

  return (
    <div>
      <h2>useRef vs useState</h2>

      <div>
        <h4>State Input</h4>
        <input
          type="text"
          value={stateInput}
          onChange={(e) => setStateInput(e.target.value)}
          placeholder="Type using useState"
        />
      </div>

      <br />

      <div>
        <h4>Ref Input</h4>
        <input
          type="text"
          ref={refInput}
          placeholder="Type using useRef"
        />
      </div>
    </div>
  );
}

export default RefVsState;
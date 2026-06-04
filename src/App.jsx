import { useRef } from "react";

export default function App() {
  const inputRef = useRef(null);

  const selectText = () => {
    inputRef.current.select();
  };

  return (
    <>
      <input
        ref={inputRef}
        defaultValue="HELLO123"
      />

      <button onClick={selectText}>
        Select Text
      </button>
    </>
  );
}
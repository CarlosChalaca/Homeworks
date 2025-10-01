import { useDispatch, useSelector } from "react-redux";
import { RootState } from "./store/store";
import { increment, decrement, incrementByValue } from "./store/slices/counterSlice";
import { push, clear } from "./store/slices/stackSlice";
import { useState } from "react";

function App() {
  const counter = useSelector((state: RootState) => state.counter.value);
  const stack = useSelector((state: RootState) => state.stack.items);
  const dispatch = useDispatch();

  const [counterInput, setCounterInput] = useState<string>("");
  const [stackInput, setStackInput] = useState<string>("");

  return (
    <div>
      <h1>ReduxApp - Challenge 10</h1>
      <h2>Counter: {counter}</h2>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>

      <div>
        <input
          type="number"
          placeholder="Value"
          value={counterInput}
          onChange={(e) => setCounterInput(e.target.value)}
        />
        <button
          onClick={() => {
            if (counterInput !== "") {
              dispatch(incrementByValue(Number(counterInput)));
            }
          }}
        >
          Increment By Value
        </button>
      </div>

      <h2>Stack</h2>
      <p>Current Stack: [{stack.join(", ")}]</p>
      <div>
        <input
          type="number"
          placeholder="Value"
          value={stackInput}
          onChange={(e) => setStackInput(e.target.value)}
        />
        <button
          onClick={() => {
            if (stackInput !== "") {
              dispatch(push(Number(stackInput)));
              setStackInput("");
            }
          }}
        >
          Agregar al Stack
        </button>
        <button onClick={() => dispatch(clear())}>Clear Stack</button>
      </div>
    </div>
  );
}

export { App };


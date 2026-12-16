import { createMemo, createSignal, createStore } from "solid-js";

export default function App() {
  const [items] = createStore([[1], [2]]);
  const [index, setIndex] = createSignal(0);

  const selected = createMemo(() => items[index()]);

  return (
    <main>
      <p>Selected value: {selected()[0]}</p>

      <button type="button" onClick={() => setIndex((current) => current + 1)}>
        Next
      </button>
    </main>
  );
}

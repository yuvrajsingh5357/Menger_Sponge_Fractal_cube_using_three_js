import { useState } from "react";
import { Scene } from "./components/Scene";
import { UI } from "./components/UI";
import "@fontsource/inter";

function App() {
  const [iteration, setIteration] = useState(2);

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative', overflow: 'hidden' }}>
      <Scene iteration={iteration} />
      <UI iteration={iteration} setIteration={setIteration} />
    </div>
  );
}

export default App;

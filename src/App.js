import "./App.css";
import Weather from "./component/Weather";
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

function App() {
  return (
    <div className="App">
      <Weather />
    </div>
  );
}

export default App;

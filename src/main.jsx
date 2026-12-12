import { createRoot } from "react-dom/client";
import App from "./App";
import { bindPointerEffect } from "./effects/pointer";
import { bindScrollEffect } from "./effects/scroll";

bindScrollEffect();
bindPointerEffect();

createRoot(document.getElementById("root")).render(<App />);

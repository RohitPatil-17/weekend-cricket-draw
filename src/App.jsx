import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import SetupDraw from "./pages/SetupDraw";
import LiveDraw from "./pages/LiveDraw";
import Result from "./pages/Result";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/setup" element={<SetupDraw />} />

        <Route path="/live" element={<LiveDraw />} />

        <Route path="/result" element={<Result />} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Results from "./pages/Results"; // ✅ Import Results page

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/home" element={<Home />} />
        <Route path="/results/:id" element={<Results />} /> {/* ✅ Results route */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;

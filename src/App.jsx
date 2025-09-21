import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Booking from "./pages/Booking";
import Results from "./pages/Results";

export default function App() {
  return (
    <Router>
      <nav className="p-4 bg-blue-600 text-white flex gap-6 justify-center text-lg shadow">
        <Link to="/">الرئيسية</Link>
        <Link to="/booking">حجز موعد</Link>
        <Link to="/results">النتائج</Link>
      </nav>
      <div className="p-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/results" element={<Results />} />
        </Routes>
      </div>
    </Router>
  );
}

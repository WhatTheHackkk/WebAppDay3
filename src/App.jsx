import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import About from "./pages/About";
import Events from "./pages/Events";
import Register from "./pages/Register";

export default function App() {
    const location = useLocation();

    return (
        <>
            <Navbar />

            <div className="page-container" key={location.pathname}>
                <Routes location={location}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/events" element={<Events />} />
                    <Route path="/register" element={<Register />} />
                </Routes>
            </div>
        </>
    );
}

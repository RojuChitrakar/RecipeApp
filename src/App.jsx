import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import MealDetail from "./pages/MealDetail";

export default function App() {
  return (
    <div>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Home/>}/>
          <Route path="/meal/:id" element={<MealDetail/>}/>
        </Routes>
      </div>
    </div>
  );
}

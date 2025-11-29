import Navbar from "./components/Navbar";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Search from "./pages/Search";
import Categories from "./pages/Categories";
import CategoryMeals from "./pages/CategoryMeals";
import MealDetails from "./pages/MealDetails";
import RandomMeal from "./pages/RandomMeal";

export default function App() {
  return (
    <div className="max-w-4xl mx-auto px-4">

      {/* ✅ NAVBAR ALWAYS AT TOP */}
      <Navbar />

      {/* Pages change below, but navbar does NOT reload */}
      <div className="mt-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<Search />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/categories/:cat" element={<CategoryMeals />} />
          <Route path="/meal/:id" element={<MealDetails />} />
          <Route path="/random" element={<RandomMeal />} />
        </Routes>
      </div>

    </div>
  );
}

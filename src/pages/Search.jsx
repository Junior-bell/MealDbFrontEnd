import { useState } from "react";
import { api } from "../api";
import { Link } from "react-router-dom";

export default function Search() {
    const [q, setQ] = useState("");
    const [meals, setMeals] = useState([]);
    const [error, setError] = useState("");

    async function searchMeals() {
        // Input validation
        if (q.trim() === "") {
            setError("Please enter a meal name.");
            setMeals([]);
            return;
        }

        setError(""); // clear previous errors

        try {
            const res = await api.get(`/meals?search=${q}`);
            const data = res.data.meals;

            if (!data) {
                setMeals([]);
                setError("No meals found for this search.");
                return;
            }

            setMeals(data);
        } catch (err) {
            setError("Something went wrong. Try again.");
            setMeals([]);
        }
    }

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Search Meals</h1>

            <div className="flex gap-2 mb-2">
                <input
                    type="text"
                    placeholder="Search for meal..."
                    className="border p-2 flex-1 rounded"
                    value={q}
                    onChange={(e) => {
                        setQ(e.target.value);
                        if (error) setError(""); // remove error while typing
                    }}
                />

                <button
                    onClick={searchMeals}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    Search
                </button>
            </div>

            {/* ERROR MESSAGE */}
            {error && (
                <p className="text-red-500 font-semibold mb-4">{error}</p>
            )}

            {/* RESULTS */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {meals.map((meal) => (
                    <Link
                        key={meal.idMeal}
                        to={`/meal/${meal.idMeal}`}
                        className="border rounded overflow-hidden bg-white shadow"
                    >
                        <img src={meal.strMealThumb} alt="" />
                        <p className="p-2 font-semibold">{meal.strMeal}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}

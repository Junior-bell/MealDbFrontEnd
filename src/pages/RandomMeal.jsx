import { useEffect, useState } from "react";
import { api } from "../api";
import { Link } from "react-router-dom";

export default function RandomMeal() {
    const [meal, setMeal] = useState(null);

    useEffect(() => {
        api.get("/meals/random").then((res) => {
            setMeal(res.data.meals[0]);
        });
    }, []);

    if (!meal) return <p>Loading...</p>;

    return (
        <div>
            <h1 className="text-2xl font-bold mb-3">{meal.strMeal}</h1>

            <img src={meal.strMealThumb} className="rounded mb-4" />

            <p className="mb-6">{meal.strInstructions.substring(0, 300)}...</p>

            <Link
                to={`/meal/${meal.idMeal}`}
                className="bg-blue-600 text-white px-4 py-2 rounded"
            >
                Full Details
            </Link>
        </div>
    );
}

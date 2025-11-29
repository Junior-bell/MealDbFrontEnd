import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { api } from "../api";

export default function CategoryMeals() {
    const { cat } = useParams();
    const [meals, setMeals] = useState([]);

    useEffect(() => {
        api.get(`/categories/${cat}/meals`).then((res) => {
            setMeals(res.data.meals || []);
        });
    }, [cat]);

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">{cat} Meals</h1>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {meals.map((meal) => (
                    <Link
                        key={meal.idMeal}
                        to={`/meal/${meal.idMeal}`}
                        className="border rounded overflow-hidden bg-white shadow"
                    >
                        <img src={meal.strMealThumb} alt="" className="w-full" />
                        <p className="p-2 font-semibold">{meal.strMeal}</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}

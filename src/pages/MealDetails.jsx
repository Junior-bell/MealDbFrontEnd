import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { api } from "../api";

export default function MealDetails() {
    const { id } = useParams();
    const [meal, setMeal] = useState(null);

    useEffect(() => {
        api.get(`/meals/${id}`).then((res) => {
            setMeal(res.data.meals[0]);
        });
    }, [id]);

    if (!meal) return <p>Loading...</p>;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-3">{meal.strMeal}</h1>

            <img src={meal.strMealThumb} className="rounded mb-4" />

            <h2 className="text-xl font-semibold mb-2">Instructions</h2>
            <p className="mb-4 whitespace-pre-line">{meal.strInstructions}</p>

            {meal.strYoutube && (
                <div>
                    <h2 className="text-xl font-semibold mb-2">Video Tutorial</h2>
                    <iframe
                        width="100%"
                        height="315"
                        src={`https://www.youtube.com/embed/${meal.strYoutube.slice(-11)}`}
                        allowFullScreen
                    ></iframe>
                </div>
            )}
        </div>
    );
}

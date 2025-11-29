import { useEffect, useState } from "react";
import { api } from "../api";
import { Link } from "react-router-dom";

export default function Categories() {
    const [cats, setCats] = useState([]);

    useEffect(() => {
        api.get("/categories").then((res) => {
            setCats(res.data.categories || []);
        });
    }, []);

    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Categories</h1>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {cats.map((cat) => (
                    <Link
                        key={cat.idCategory}
                        to={`/categories/${cat.strCategory}`}
                        className="p-4 border rounded text-center bg-gray-100 hover:bg-gray-200"
                    >
                        {cat.strCategory}
                    </Link>
                ))}
            </div>
        </div>
    );
}

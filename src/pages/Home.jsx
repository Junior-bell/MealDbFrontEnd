import { Link } from "react-router-dom";

export default function Home() {
    return (
        <div className="text-center space-y-4">
            <h1 className="text-3xl font-bold">TheMealDB Explorer</h1>

            <Link to="/search" className="block bg-blue-600 text-white p-3 rounded">
                Search Meals
            </Link>

            <Link to="/categories" className="block bg-green-600 text-white p-3 rounded">
                Browse Categories
            </Link>

            <Link to="/random" className="block bg-purple-600 text-white p-3 rounded">
                I'm Feeling Hungry 🍽️
            </Link>
        </div>
    );
}

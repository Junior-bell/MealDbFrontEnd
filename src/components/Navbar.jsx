import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
    const { pathname } = useLocation();

    const linkClass = (path) =>
        `px-4 py-2 rounded-lg transition ${pathname === path
            ? "bg-blue-600 text-white shadow"
            : "text-gray-700 hover:bg-gray-200"
        }`;

    return (
        <nav
            className="
        fixed top-0 left-0 right-0 z-50
        bg-white/90 backdrop-blur-md
        border-b border-gray-200
        shadow-md
      "
        >
            <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
                <Link to="/" className="text-2xl font-bold tracking-tight text-blue-700">
                    MealDB
                </Link>

                <div className="flex gap-3">
                    <Link className={linkClass("/")} to="/">Home</Link>
                    <Link className={linkClass("/search")} to="/search">Search</Link>
                    <Link className={linkClass("/categories")} to="/categories">Categories</Link>
                    <Link className={linkClass("/random")} to="/random">Random</Link>
                </div>
            </div>
        </nav>
    );
}

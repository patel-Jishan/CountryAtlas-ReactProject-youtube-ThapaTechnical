import { NavLink } from "react-router-dom";

export const Headers = () => {
  return (
    <header className="bg-slate-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <NavLink
            to="/"
            className="text-2xl font-bold text-white tracking-wide"
          >
            WorldAtlas
          </NavLink>

          {/* Navigation */}
          <nav>
            <ul className="flex gap-6 text-sm font-medium">
              {["/", "/about", "/country", "/contact"].map((path, index) => (
                <li key={index}>
                  <NavLink
                    to={path}
                    className={({ isActive }) =>
                      `px-3 py-2 rounded-lg transition ${
                        isActive
                          ? "bg-blue-600 text-white"
                          : "text-gray-300 hover:text-white hover:bg-slate-800"
                      }`
                    }
                  >
                    {path === "/"
                      ? "Home"
                      : path.replace("/", "").charAt(0).toUpperCase() +
                        path.slice(2)}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

        </div>
      </div>
    </header>
  );
};

import { NavLink } from "react-router-dom";

export const CountryCard = ({ country }) => {
  const { flags, name, population, region, capital, cca3 } = country;

  return (
    <li
      className="
        group relative h-[420px]
        rounded-2xl overflow-hidden
        bg-white/10 backdrop-blur-xl
        border border-white/20
        shadow-xl hover:shadow-2xl
        hover:scale-105
        transition-all duration-300
        flex flex-col
      "
    >
      {/* Flag */}
      <div className="h-44 overflow-hidden shrink-0">
        <img
          src={flags?.svg}
          alt={flags?.alt || name?.common}
          className="
            w-full h-full object-cover
            group-hover:scale-110
            transition-transform duration-500
          "
        />
      </div>

      {/* Content */}
      <div className="flex-1 p-5 space-y-3 text-white">
        <h3 className="text-xl font-bold tracking-wide line-clamp-1">
          {name?.common}
        </h3>

        <p className="text-sm text-white/80">
          🌍 <span className="font-semibold">Region:</span> {region}
        </p>

        <p className="text-sm text-white/80">
          👥 <span className="font-semibold">Population:</span>{" "}
          {population?.toLocaleString()}
        </p>

        <p className="text-sm text-white/80">
          🏛 <span className="font-semibold">Capital:</span>{" "}
          {capital?.[0] || "N/A"}
        </p>
      </div>

      {/* Read More Button */}
      <div className="p-4 pt-0">
        <NavLink
          to={`/country/${cca3}`}
          className="
            inline-block w-full text-center
            py-2 rounded-xl
            bg-blue-500/20 border border-blue-400/30
            text-blue-300 font-semibold
            hover:bg-blue-500/30 hover:text-white
            transition
          "
        >
          Read More →
        </NavLink>
      </div>

      {/* Glow */}
      <div
        className="
          pointer-events-none absolute inset-0 rounded-2xl
          bg-gradient-to-br
          from-blue-500/10 via-purple-500/10 to-pink-500/10
          opacity-0 group-hover:opacity-100
          transition
        "
      />
    </li>
  );
};

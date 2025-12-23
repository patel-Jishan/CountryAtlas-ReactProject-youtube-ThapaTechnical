import { useEffect, useState, useTransition } from "react";
import { useParams, NavLink } from "react-router-dom";
import { getCountryIndData } from "../api/postApi";
import { Loader } from "../components/UI/Loader";

export const CountryDetails = () => {
  const { id } = useParams();
  const [isPending, startTransition] = useTransition();
  const [country, setCountry] = useState(null);

  useEffect(() => {
    const fetchCountry = async () => {
      const res = await getCountryIndData(id);

      startTransition(() => {
        setCountry(res.data);
      });
    };

    fetchCountry();
  }, [id]);

  if (isPending || !country) return <Loader />;

  const {
    flags,
    name,
    population,
    region,
    subregion,
    capital,
    tld,
    currencies,
    languages,
    borders,
  } = country;

  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#050505] via-[#0b1220] to-[#020617] px-6">
      
      {/* Perspective wrapper */}
      <div className="perspective-[1200px]">
        
        {/* 3D Card */}
        <div
          className="
            relative max-w-5xl w-full
            bg-white/10 backdrop-blur-2xl
            border border-white/20
            rounded-3xl shadow-[0_40px_80px_rgba(0,0,0,0.7)]
            p-8 text-white
            transition-transform duration-500
            hover:rotate-x-6 hover:-rotate-y-6 hover:scale-105
            transform-style-preserve-3d
          "
        >
          {/* Glow Layer */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 blur-2xl opacity-70 -z-10" />

          {/* Content */}
          <div className="grid md:grid-cols-2 gap-10 items-center">
            
            {/* Flag */}
            <img
              src={flags?.svg}
              alt={flags?.alt || name?.common}
              className="
                w-full rounded-2xl
                shadow-[0_30px_60px_rgba(0,0,0,0.8)]
                transform translate-z-20
              "
            />

            {/* Info */}
            <div className="space-y-3 transform translate-z-30">
              <h1 className="text-4xl font-extrabold tracking-wide">
                {name?.common}
              </h1>

              <p><span className="font-semibold">Population:</span> {population?.toLocaleString()}</p>
              <p><span className="font-semibold">Region:</span> {region}</p>
              <p><span className="font-semibold">Sub Region:</span> {subregion}</p>
              <p><span className="font-semibold">Capital:</span> {capital?.[0]}</p>
              <p><span className="font-semibold">Top Level Domain:</span> {tld?.[0]}</p>

              <p>
                <span className="font-semibold">Languages:</span>{" "}
                {languages && Object.values(languages).join(", ")}
              </p>

              <p>
                <span className="font-semibold">Currencies:</span>{" "}
                {currencies &&
                  Object.values(currencies).map((c) => c.name).join(", ")}
              </p>
            </div>
          </div>

          {/* Borders */}
          {borders && (
            <div className="mt-8 transform translate-z-20">
              <h3 className="text-xl font-semibold mb-3">Border Countries</h3>
              <div className="flex flex-wrap gap-3">
                {borders.map((border) => (
                  <span
                    key={border}
                    className="px-4 py-2 bg-white/20 rounded-xl shadow hover:bg-white/30 transition"
                  >
                    {border}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Back Button */}
          <div className="mt-10 text-center transform translate-z-40">
            <NavLink
              to="/country"
              className="
                inline-block px-8 py-3 rounded-2xl
                bg-blue-500/20 border border-blue-400/30
                text-blue-300 font-semibold
                hover:bg-blue-500/30 hover:text-white
                transition
              "
            >
              ← Back to Countries
            </NavLink>
          </div>
        </div>
      </div>
    </section>
  );
};

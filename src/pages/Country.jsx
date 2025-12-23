import { useEffect, useState, useTransition } from "react";
import { getCountryData } from "../api/postApi";
import { Loader } from "../components/UI/Loader";
import { CountryCard } from "../components/CountryCard";
import { SearchFilter } from "../components/UI/SearchFilter ";

export const Country = () => {
  const [isPending, startTransition] = useTransition();
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const fetchCountries = async () => {
      const res = await getCountryData();

      startTransition(() => {
        setCountries(res.data);
      });
    };

    fetchCountries();
  }, []);

  if (isPending) return <Loader />;

  // 🔍 search logic
  const searchCountry = (country) =>
    country.name.common.toLowerCase().includes(search.toLowerCase());

  // 🌍 filter logic
  const filterRegion = (country) => {
    if (filter === "all") return true;
    return country.region === filter;
  };

  // ✅ final filtered data
  const filteredCountries = countries.filter(
    (country) => searchCountry(country) && filterRegion(country)
  );

  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-900 via-black to-slate-800 px-6 py-12">

      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        countries={countries}
        setCountries={setCountries}
      />

      <h1 className="text-3xl md:text-4xl font-bold text-center text-white mb-12">
        🌍 Explore Countries
      </h1>

      <ul className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {filteredCountries.map((country) => (
          <CountryCard key={country.cca3} country={country} />
        ))}
      </ul>
    </section>
  );
};

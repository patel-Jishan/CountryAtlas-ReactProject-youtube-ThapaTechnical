export const SearchFilter = ({
  search,
  setSearch,
  filter,
  setFilter,
  countries,
  setCountries,
}) => {

  const sortCountries = (order) => {
    const sortedCountries = [...countries].sort((a, b) =>
      order === "asc"
        ? a.name.common.localeCompare(b.name.common)
        : b.name.common.localeCompare(a.name.common)
    );

    setCountries(sortedCountries);
  };

  return (
    <section className="max-w-7xl mx-auto mb-10 flex flex-col md:flex-row gap-6 justify-between items-center">

      {/* 🔍 Search */}
      <input
        type="text"
        placeholder="🔍 Search country..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full md:w-1/2 px-5 py-3 rounded-xl bg-black/30 backdrop-blur-md border border-white/20 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-blue-500/40"
      />

      {/* 🔃 Sort Buttons */}
      <div className="flex gap-3">
        <button
          onClick={() => sortCountries("asc")}
          className="px-4 py-2 rounded-lg bg-white/20 text-white hover:bg-white/30 transition"
        >
          A → Z
        </button>

        <button
          onClick={() => sortCountries("desc")}
          className="px-4 py-2 rounded-lg bg-white/20 text-white hover:bg-white/30 transition"
        >
          Z → A
        </button>
      </div>

      {/* 🌍 Filter */}
      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="w-full md:w-56 px-5 py-3 rounded-xl bg-black/30 backdrop-blur-md border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-purple-500/40"
      >
        <option value="all">🌍 All Regions</option>
        <option value="Africa">Africa</option>
        <option value="Americas">America</option>
        <option value="Asia">Asia</option>
        <option value="Europe">Europe</option>
        <option value="Oceania">Oceania</option>
      </select>
    </section>
  );
};

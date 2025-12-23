import countryFacts from "../api/countryData.json";

export const About = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Here are the <span className="text-blue-500">Interesting Facts</span>
          <br />
          We’re proud of
        </h2>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {countryFacts.map((country) => {
            const {
              id,
              countryName,
              capital,
              population,
              interestingFact,
            } = country;

            return (
              <div
                key={id}
                className="bg-gradient-to-br from-slate-900 to-slate-800 p-6 rounded-2xl shadow-xl hover:scale-105 transition"
              >
                <h3 className="text-2xl font-semibold mb-4 text-blue-400">
                  {countryName}
                </h3>

                <p className="text-gray-300 mb-2">
                  <span className="font-semibold text-white">Capital:</span>{" "}
                  {capital}
                </p>

                <p className="text-gray-300 mb-2">
                  <span className="font-semibold text-white">Population:</span>{" "}
                  {population.toLocaleString()}
                </p>

                <p className="text-gray-300">
                  <span className="font-semibold text-white">
                    Interesting Fact:
                  </span>{" "}
                  {interestingFact}
                </p>
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
};

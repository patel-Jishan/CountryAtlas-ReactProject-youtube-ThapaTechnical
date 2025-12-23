export const HeroSection =()=>{
    return(
         <section className="min-h-[80vh] flex items-center">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left Content */}
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
            Explore the World, <br />
            <span className="text-blue-500">One Country at a Time.</span>
          </h1>

          <p className="text-gray-400 mb-8 max-w-lg">
            Discover the history, culture, and beauty of every nation.
            Sort, search, and filter through countries to find the
            details you need.
          </p>

          <button className="bg-blue-600 hover:bg-blue-700 transition px-6 py-3 rounded-xl font-semibold text-white shadow-lg">
            Start Exploring
          </button>
        </div>

        {/* Right Image / Illustration */}
        <div className="flex justify-center">
          <div className="w-full max-w-md h-64 md:h-80 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 shadow-2xl">
            <img src="https://png.pngtree.com/png-clipart/20250606/original/pngtree-world-travel-destinations-globe-airplane-suitcase-png-image_21128876.png" alt="world beauty" />
          </div>
        </div>

      </div>
    </section>
    )
}
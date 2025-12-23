export const Contact = () => {

  const handleFormSubmit = (e) => {
    e.preventDefault(); // stop page reload

    const formData = new FormData(e.target);
    const formInputData = Object.fromEntries(formData.entries());

    console.log(formInputData);
  };
  

  return (
    <section className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 flex items-center justify-center px-4">

      <div className="
        w-full max-w-lg
        bg-black/30
        backdrop-blur-xl
        p-8
        rounded-2xl
        shadow-2xl
        border border-white/20
      ">

        {/* Title */}
        <h2 className="text-3xl font-bold text-center text-blue-200 mb-6">
          Contact Us
        </h2>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleFormSubmit}>

          <input
            type="text"
            name="username"
            placeholder="Enter your name"
            autoComplete="off"
            required
            className="w-full px-4 py-3 bg-white/10 text-white placeholder-white/60 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            autoComplete="off"
            required
            className="w-full px-4 py-3 bg-white/10 text-white placeholder-white/60 border border-white/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <textarea
            name="message"
            rows="5"
            placeholder="Enter your message"
            autoComplete="off"
            required
            className="w-full px-4 py-3 bg-white/10 text-white placeholder-white/60 border border-white/20 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
          ></textarea>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition duration-300"
          >
            Send Message
          </button>

        </form>
      </div>
    </section>
  );
};

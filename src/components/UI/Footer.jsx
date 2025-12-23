import { NavLink } from "react-router-dom";
import footerContact from "../../api/footerApi.json";

export const Footers = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white pt-12">
      
      {/* Top Section */}
      <div className="max-w-6xl mx-auto px-6 grid gap-10 sm:grid-cols-2 md:grid-cols-4">

        {/* Logo / About */}
        <div>
          <h3 className="text-2xl font-bold text-blue-400 mb-3">
            MyWebsite
          </h3>
          <p className="text-sm text-white/70">
            Learn, explore and grow with modern web technologies.
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            {[
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
              { name: "Country", path: "/country" },
              { name: "Contact", path: "/contact" },
            ].map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  className={({ isActive }) =>
                    `block transition ${
                      isActive
                        ? "text-blue-400 font-semibold"
                        : "text-white/70 hover:text-blue-400"
                    }`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="md:col-span-2">
          <h4 className="text-lg font-semibold mb-4">Contact Info</h4>

          <div className="grid gap-4 sm:grid-cols-2">
            {footerContact.map((curData, index) => {
              const { icon, title, details } = curData;

              return (
                <div
                  key={index}
                  className="
                    flex items-center gap-4
                    bg-white/10 backdrop-blur-lg
                    p-4 rounded-xl
                    border border-white/20
                  "
                >
                  <div className="text-3xl">{icon}</div>

                  <div>
                    <p className="font-semibold">{title}</p>
                    <p className="text-sm text-white/70 break-all">
                      {details}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Bottom Line */}
      <div className="mt-12 border-t border-white/20 py-6 text-center text-white/50 text-sm">
        © 2025 Jishan Patel. All rights reserved.
      </div>
    </footer>
  );
};

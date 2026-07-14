import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white px-6">
      <div className="text-center max-w-2xl">
        {/* Name / Title */}
        <h1 className="text-5xl sm:text-6xl font-extrabold mb-4">
          Hi, I'm <span className="text-cyan-400">Tabish Nawaz</span>
        </h1>

        {/* Role */}
        <h2 className="text-xl sm:text-2xl text-gray-300 mb-6">
          Frontend Developer | React.js Enthusiast
        </h2>

        {/* Description */}
        <p className="text-gray-400 leading-relaxed mb-8">
          I build modern, responsive, and user-friendly web applications using
          React.js, JavaScript (ES6), and Tailwind CSS. I enjoy turning ideas
          into real-world projects and continuously improving my development skills.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/projects"
            className="bg-cyan-500 hover:bg-cyan-600 text-black font-semibold px-6 py-3 rounded-xl shadow-lg transition"
          >
            View Projects
          </Link>

          <Link
            to="/contact"
            className="border border-cyan-500 hover:bg-cyan-500 hover:text-black px-6 py-3 rounded-xl transition"
          >
            Contact Me
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;

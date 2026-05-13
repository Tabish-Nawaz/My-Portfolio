function Skills() {
  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center px-6">

      {/* Heading */}
      <h1 className="text-4xl font-bold mb-10 text-cyan-400">
        My Skills
      </h1>

      {/* Skills Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-4xl w-full">

        {/* Skill Card */}
        <div className="bg-slate-800 p-5 rounded-xl text-center shadow-lg border border-slate-700 hover:scale-105 transition">
          HTML 5
        </div>

        <div className="bg-slate-800 p-5 rounded-xl text-center shadow-lg border border-slate-700 hover:scale-105 transition">
          CSS 3
        </div>

        <div className="bg-slate-800 p-5 rounded-xl text-center shadow-lg border border-slate-700 hover:scale-105 transition">
          JavaScript (ES6)
        </div>

        <div className="bg-slate-800 p-5 rounded-xl text-center shadow-lg border border-slate-700 hover:scale-105 transition">
          React.js
        </div>

        <div className="bg-slate-800 p-5 rounded-xl text-center shadow-lg border border-slate-700 hover:scale-105 transition">
          Tailwind CSS
        </div>

        <div className="bg-slate-800 p-5 rounded-xl text-center shadow-lg border border-slate-700 hover:scale-105 transition">
          GLI/CLI
        </div>

        <div className="bg-slate-800 p-5 rounded-xl text-center shadow-lg border border-slate-700 hover:scale-105 transition">
          Git & GitHub
        </div>

        <div className="bg-slate-800 p-5 rounded-xl text-center shadow-lg border border-slate-700 hover:scale-105 transition">
          Operating System
        </div>

        <div className="bg-slate-800 p-5 rounded-xl text-center shadow-lg border border-slate-700 hover:scale-105 transition">
          Typing 55 WPM
        </div>

        <div className="bg-slate-800 p-5 rounded-xl text-center shadow-lg border border-slate-700 hover:scale-105 transition">
          MS Office
        </div>

        <div className="bg-slate-800 p-5 rounded-xl text-center shadow-lg border border-slate-700 hover:scale-105 transition">
          Hardware / Software
        </div>

      </div>

    </div>
  );
}

export default Skills;
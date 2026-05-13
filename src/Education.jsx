function Education() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white px-6">

      <div className="max-w-3xl w-full">

        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-cyan-400 mb-10">
          Education
        </h1>

        {/* Matric */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mb-6 shadow-lg hover:scale-[1.02] transition">

          <h2 className="text-xl font-semibold text-white">
            Matriculation (Science – Biology)
          </h2>

          <p className="text-gray-400 mt-2">
            Completed secondary education with Science (Biology group), focusing on basic science, mathematics, and computer fundamentals.
          </p>

          <p className="text-cyan-400 mt-2 text-sm">
            Level: School Education
          </p>

        </div>

        {/* Intermediate */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mb-6 shadow-lg hover:scale-[1.02] transition">

          <h2 className="text-xl font-semibold text-white">
            Intermediate (FA – Information Technology)
          </h2>

          <p className="text-gray-400 mt-2">
            Studied Information Technology with focus on computer basics, office tools, and introductory programming concepts.
          </p>

          <p className="text-cyan-400 mt-2 text-sm">
            Level: College Education
          </p>

        </div>

        {/* BS */}
        <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 mb-6 shadow-lg hover:scale-[1.02] transition">

          <h2 className="text-xl font-semibold text-white">
            BS (Information Technology)
          </h2>

          <p className="text-gray-400 mt-2">
            Currently pursuing a Bachelor’s degree in Information Technology,
            learning modern web development, programming, databases, and software engineering concepts.
          </p>

          <p className="text-cyan-400 mt-2 text-sm">
            Institution: University Level
          </p>

        </div>

        {/* Current Semester */}
        <div className="bg-slate-800 border border-cyan-500 rounded-2xl p-6 shadow-lg hover:scale-[1.02] transition">

          <h2 className="text-xl font-semibold text-white">
            Current Progress
          </h2>

          <p className="text-gray-400 mt-2">
            I am currently in my <span className="text-cyan-400 font-semibold">4th Semester</span> of BS IT.
            Improving my skills in React.js, JavaScript (ES6), and building real-world projects for frontend development.
          </p>

          <p className="text-cyan-400 mt-2 text-sm">
            Status: Present (Learning Phase)
          </p>

        </div>

      </div>

    </div>
  );
}

export default Education;
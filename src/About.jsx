function About() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white px-6">

      <div className="max-w-2xl bg-slate-800 p-8 rounded-2xl shadow-lg border border-slate-700">

        <h1 className="text-3xl font-bold mb-4 text-cyan-400">
          About Me
        </h1>

        <p className="text-gray-300 leading-relaxed mb-4">
          I am a passionate Frontend Developer who loves building modern,
          responsive, and user-friendly web applications using React.js and Tailwind CSS.
        </p>

        <p className="text-gray-300 leading-relaxed mb-4">
          I enjoy learning new technologies and improving my skills in
          JavaScript, React ecosystem, and full-stack development.
        </p>

        <p className="text-gray-300 leading-relaxed mb-4">
          My goal is to become a professional full-stack developer and
          contribute to real-world projects that solve meaningful problems.
        </p>

      </div>

    </div>
  );
}

export default About;
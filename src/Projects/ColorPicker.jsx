import { useState } from "react";

function ColorPicker() {
  const [color, setColor] = useState("#ffffff");

  function handleChange(e) {
    setColor(e.target.value);
  }

  const isDark = parseInt(color.slice(1), 16) < 0xffffff / 2;

  function copyColor() {
    navigator.clipboard.writeText(color);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-3xl p-8 w-80 text-center space-y-6">
        <h1 className="text-3xl font-bold text-white tracking-wide">
          🎨 Color Picker
        </h1>

        {/* Color Box */}
        <div
          className="h-56 w-56 mx-auto rounded-3xl flex flex-col items-center justify-center transition-all duration-500 shadow-lg"
          style={{ backgroundColor: color }}
        >
          <p
            className={`${isDark ? "text-white" : "text-black"} font-semibold text-lg`}
          >
            {color}
          </p>

          <button
            onClick={copyColor}
            className={`mt-3 px-4 py-1.5 rounded-lg font-medium transition-all duration-300 
            ${
              isDark
                ? "bg-white text-black hover:bg-gray-200"
                : "bg-black text-white hover:bg-gray-800"
            }`}
          >
            Copy
          </button>
        </div>

        {/* Color Picker */}
        <div className="flex flex-col items-center gap-3">
          <label className="text-white text-sm tracking-wide">
            Pick your color
          </label>

          <input
            type="color"
            value={color}
            onChange={handleChange}
            className="w-20 h-12 cursor-pointer rounded-lg border-2 border-white/30 shadow-md hover:scale-110 transition duration-300"
          />
        </div>
      </div>
    </div>
  );
}

export default ColorPicker;

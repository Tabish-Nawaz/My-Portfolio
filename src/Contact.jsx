import { useForm } from "react-hook-form";
import { registrationSchema } from "./Projects/schema";
import { yupResolver } from "@hookform/resolvers/yup";

function Contact() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: yupResolver(registrationSchema)
  });

  const onSubmit = (data) => {
    console.log(data);
  };

  return (
    <div className="mt-5 min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 px-4">

      <form
        className="bg-slate-900/80 backdrop-blur-xl p-8 rounded-2xl shadow-2xl border border-slate-700 w-full max-w-md"
        onSubmit={handleSubmit(onSubmit)}
      >

        {/* Title */}
        <h1 className="text-center text-3xl font-bold text-cyan-400 mb-6">
          Registration Form
        </h1>

        {/* Name */}
        <label className="text-sm text-gray-300">User Name</label>
        <input
          type="text"
          id="name"
          placeholder="Enter your name"
          className="w-full px-4 py-2 mt-1 mb-3 rounded-xl bg-slate-800 text-white border border-slate-600 outline-none focus:ring-2 focus:ring-cyan-500 transition"
          {...register("name", { required: true })}
        />
        {errors.name && (
          <p className="text-red-400 text-xs mb-3">{errors.name.message}</p>
        )}

        {/* Email */}
        <label className="text-sm text-gray-300">Email</label>
        <input
          type="email"
          id="email"
          placeholder="Enter your email"
          className="w-full px-4 py-2 mt-1 mb-3 rounded-xl bg-slate-800 text-white border border-slate-600 outline-none focus:ring-2 focus:ring-cyan-500 transition"
          {...register("email")}
        />
        {errors.email && (
          <p className="text-red-400 text-xs mb-3">
            {errors.email.message}
          </p>
        )}
        
        <p className="text-red-400 text-xs mb-3">
          {errors.skills?.message}
        </p>

        {/* Password */}
        <label className="text-sm text-gray-300">Password</label>
        <input
          type="password"
          id="password"
          placeholder="Enter password"
          className="w-full px-4 py-2 mt-1 mb-3 rounded-xl bg-slate-800 text-white border border-slate-600 outline-none focus:ring-2 focus:ring-cyan-500 transition"
          {...register("password", { required: true })}
        />

        {errors.password && (
          <p className="text-red-400 text-xs mb-3">
            {errors.password.message}
          </p>
        )}

        {/* Confirm Password */}
        <label className="text-sm text-gray-300">Confirm Password</label>
        <input
          type="password"
          id="password2"
          placeholder="Confirm password"
          className="w-full px-4 py-2 mt-1 mb-3 rounded-xl bg-slate-800 text-white border border-slate-600 outline-none focus:ring-2 focus:ring-cyan-500 transition"
          {...register("password2", { required: true })}
        />

        {errors.password2 && (
          <p className="text-red-400 text-xs mb-3">
            {errors.password2.message}
          </p>
        )}

        {/* Button */}
        <button
          type="submit"
          className="w-full mt-4 bg-cyan-500 hover:bg-cyan-600 text-black font-semibold py-2 rounded-xl shadow-lg transition"
        >
          Register
        </button>

      </form>
    </div>
  );
}

export default Contact;
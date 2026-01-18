"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import { signIn } from "next-auth/react";
import Container from "@/components/Container";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { FcGoogle } from "react-icons/fc";

export default function LoginPage() {
  const { register, handleSubmit } = useForm();
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const onSubmit = async (data) => {
    setLoading(true);
    await signIn("credentials", {
      email: data.email.toLowerCase().trim(),
      password: data.password.trim(),
      callbackUrl: document.referrer || "/",
    });
    setLoading(false);
  };

  return (
    <Container className="relative my-10 flex items-center justify-center overflow-hidden">
      {/* 🌈 Background (Theme Aware) */}
      <div
        className="absolute inset-0 -z-10 
        bg-linear-to-br 
        from-sky-100 via-white to-purple-100
        dark:from-cyan-500/30 dark:via-blue-600/30 dark:to-purple-600/30
      "
      />

      {/* 🪟 Card */}
      <div
        className="
          w-full max-w-md rounded-3xl p-8 shadow-xl
          bg-white dark:bg-white/10
          backdrop-blur-none dark:backdrop-blur-xl
          border border-gray-200 dark:border-white/20
        "
      >
        {/* Title */}
        <h1
          className="text-4xl font-extrabold text-center mb-2
          bg-linear-to-r from-blue-600 to-cyan-500
          dark:from-cyan-400 dark:to-purple-500
          bg-clip-text text-transparent
        "
        >
          Welcome Back
        </h1>

        <p className="text-center text-sm text-gray-500 dark:text-gray-300 mb-8">
          Login to continue to your dashboard
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Email */}
          <div className="relative">
            <input
              {...register("email")}
              type="email"
              required
              placeholder="Email"
              className="
                peer w-full rounded-xl px-4 pt-5 pb-2
                bg-transparent
                border border-gray-300 dark:border-white/30
                text-gray-900 dark:text-white
                placeholder-transparent
                focus:outline-none focus:border-cyan-500
                transition
              "
            />
            <label
              className="
                absolute left-4 top-2 text-xs
                text-gray-500 dark:text-gray-300
                peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm
                peer-focus:top-2 peer-focus:text-xs
                transition-all
              "
            >
              Email Address
            </label>
          </div>

          {/* Password */}
          <div className="relative">
            <input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              required
              placeholder="Password"
              className="
                peer w-full rounded-xl px-4 pt-5 pb-2
                bg-transparent
                border border-gray-300 dark:border-white/30
                text-gray-900 dark:text-white
                placeholder-transparent
                focus:outline-none focus:border-cyan-500
                transition
              "
            />
            <label
              className="
                absolute left-4 top-2 text-xs
                text-gray-500 dark:text-gray-300
                peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm
                peer-focus:top-2 peer-focus:text-xs
                transition-all
              "
            >
              Password
            </label>

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-4 text-gray-500 dark:text-gray-300"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full rounded-xl py-3 font-semibold
              bg-cyan-600 hover:bg-cyan-700
              dark:bg-linear-to-r dark:from-cyan-400 dark:to-blue-600
              text-white
              shadow-md hover:shadow-lg
              transition flex items-center justify-center gap-2
            "
          >
            {loading && <Loader2 className="animate-spin" size={18} />}
            {loading ? "Signing in..." : "Login With Email"}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="h-px w-full bg-gray-200 dark:bg-white/20" />
          <span className="text-xs text-gray-400">OR</span>
          <div className="h-px w-full bg-gray-200 dark:bg-white/20" />
        </div>

        {/* Google */}
        <button
          onClick={() =>
            signIn("google", { callbackUrl: document.referrer || "/" })
          }
          className="btn
            w-full rounded-xl py-3 font-medium
            bg-white dark:bg-white
            text-gray-800
            border border-gray-300
            shadow hover:shadow-md
            transition flex items-center justify-center gap-3
          "
        >
          <FcGoogle size={20} />
          Continue with Google
        </button>
      </div>
    </Container>
  );
}

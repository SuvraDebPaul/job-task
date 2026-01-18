"use client";

import { useForm } from "react-hook-form";
import { useState } from "react";
import Container from "@/components/Container";
import { Eye, EyeOff, Loader2, Camera } from "lucide-react";
import Image from "next/image";
import { signIn } from "next-auth/react";

export default function RegisterPage() {
  const { register, handleSubmit, reset } = useForm();
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [toast, setToast] = useState("");

  const onSubmit = async (data) => {
    setLoading(true);

    let imageUrl =
      "https://img.freepik.com/premium-vector/vector-flat-illustration-grayscale-avatar-user-profile-person-icon-gender-neutral-silhouette-profile-picture-suitable-social-media-profiles-icons-screensavers-as-templatex9xa_719432-2210.jpg";

    const file = data.image?.[0];
    if (file) {
      imageUrl = uploadToImgbb(file);
    }

    const user = {
      name: data.name,
      email: data.email.toLowerCase().trim(),
      password: data.password.trim(),
      imageUrl,
      role: "user",
      status: "active",
    };

    const res = await fetch(`${process.env.NEXT_PUBLIC_DOMAIN}/api/users`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user),
    });

    if (res.ok) {
      // Step 2: Auto-login with Credentials provider
      const result = await signIn("credentials", {
        redirect: true,
        email: user.email,
        password: user.password, // Step 3: Redirect back to previous page or home
        callbackUrl: document.referrer || "/",
      });
      if (result?.error) {
        setToast("Login failed after registration");
      }
    } else {
      setToast("Registration failed");
    }

    setLoading(false);
    setTimeout(() => setToast(""), 3000);
  };

  return (
    <Container className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* 🌈 Theme-aware background */}
      <div
        className="absolute inset-0 -z-10
        bg-linear-to-br
        from-sky-100 via-white to-purple-100
        dark:from-cyan-500/30 dark:via-blue-600/30 dark:to-purple-600/30"
      />

      {/* 🪟 Card */}
      <div
        className="
          w-full max-w-lg rounded-3xl p-8 shadow-xl
          bg-white dark:bg-white/10
          backdrop-blur-none dark:backdrop-blur-xl
          border border-gray-200 dark:border-white/20
        "
      >
        <h1
          className="
          text-4xl font-extrabold text-center mb-2
          bg-linear-to-r from-blue-600 to-cyan-500
          dark:from-cyan-400 dark:to-purple-500
          bg-clip-text text-transparent"
        >
          Create Account
        </h1>

        <p className="text-center text-sm text-gray-500 dark:text-gray-300 mb-8">
          Join us and start your journey
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Avatar Upload */}
          <div className="flex flex-col items-center gap-3">
            <label className="relative cursor-pointer">
              <div
                className="
                w-28 h-28 rounded-full overflow-hidden
                border-2 border-dashed
                border-gray-300 dark:border-white/30
                flex items-center justify-center
                bg-gray-100 dark:bg-white/10"
              >
                {preview ? (
                  <Image
                    src={preview}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    width={15}
                    height={15}
                  />
                ) : (
                  <Camera className="text-gray-400" />
                )}
              </div>

              <input
                type="file"
                accept="image/*"
                {...register("image")}
                onChange={(e) =>
                  setPreview(
                    e.target.files?.[0]
                      ? URL.createObjectURL(e.target.files[0])
                      : null
                  )
                }
                className="hidden"
              />
            </label>
            <span className="text-xs text-gray-400">
              Upload profile photo (optional)
            </span>
          </div>

          {/* Name */}
          <div className="relative">
            <input
              {...register("name")}
              required
              placeholder="Full Name"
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
            <label className="absolute left-4 top-2 text-xs text-gray-500 dark:text-gray-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs transition-all">
              Full Name
            </label>
          </div>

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
            <label className="absolute left-4 top-2 text-xs text-gray-500 dark:text-gray-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs transition-all">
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
            <label className="absolute left-4 top-2 text-xs text-gray-500 dark:text-gray-300 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs transition-all">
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
            {loading ? "Creating account..." : "Register"}
          </button>
        </form>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-2 rounded-xl shadow-lg">
          {toast}
        </div>
      )}
    </Container>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  Sparkles,
  User,
} from "lucide-react";
import { authClient } from "@/app/lib/auth-client";

type SignupFields = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  role: string;
};

export default function SignupPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<SignupFields>({ mode: "onTouched" });

  const onSubmit = async (data: SignupFields) => {
    setServerError("");

    try {
      const { error } = await authClient.signUp.email({
        name: data.name.trim(),
        email: data.email.trim(),
        password: data.password,
        role: "user",
        callbackURL: "/",
      });

      if (error) {
        setServerError(
          error.message || "Could not create your account. Please try again.",
        );
        return;
      }

      router.replace("/");
      router.refresh();
    } catch {
      setServerError("Unable to sign up right now. Please try again.");
    }
  };

  return (
    <section className="relative flex min-h-[calc(100vh-100px)] items-center justify-center overflow-hidden px-6 py-16">
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#fff_1px,transparent_1px)] bg-[length:24px_24px] opacity-[0.035]" />
      <div className="pointer-events-none absolute -right-32 top-1/4 h-80 w-80 rounded-full bg-amber-400/10 blur-[130px]" />
      <div className="pointer-events-none absolute -left-32 bottom-1/4 h-80 w-80 rounded-full bg-orange-500/10 blur-[130px]" />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative w-full max-w-md"
      >
        {/* Heading */}
        <div className="mb-8 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-400/20 bg-amber-400/5 px-3.5 py-1.5 text-xs uppercase tracking-[0.2em] text-amber-400">
            <Sparkles size={13} />
            <span>Join the Community</span>
          </div>
          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            Create an account
          </h1>
          <p className="mt-3 text-sm text-neutral-400">
            Start building and exploring personalized experiences.
          </p>
        </div>

        {/* Signup card */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-7 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md sm:p-8">
          {serverError && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 flex items-center gap-2.5 rounded-xl border border-red-500/20 bg-red-500/10 p-3.5 text-xs text-red-400 sm:text-sm"
              role="alert"
            >
              <AlertCircle size={16} className="shrink-0" />
              <span>{serverError}</span>
            </motion.div>
          )}

          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="space-y-4"
          >
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-xs uppercase tracking-widest text-neutral-400"
              >
                Full Name
              </label>
              <div className="relative">
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  placeholder="John Doe"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className="w-full rounded-xl border border-white/10 bg-black/40 py-3 pl-10 pr-4 text-sm text-white placeholder:text-neutral-600 transition-colors focus:border-amber-400/60 focus:outline-none aria-[invalid=true]:border-red-400"
                  {...register("name", {
                    required: "Please enter your name.",
                    minLength: {
                      value: 2,
                      message: "Your name must be at least 2 characters.",
                    },
                  })}
                />
                <User
                  size={16}
                  aria-hidden="true"
                  className="absolute left-3.5 top-3.5 text-neutral-500"
                />
              </div>
              {errors.name && (
                <p id="name-error" className="mt-1.5 text-sm text-red-400">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-xs uppercase tracking-widest text-neutral-400"
              >
                Email Address
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="name@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className="w-full rounded-xl border border-white/10 bg-black/40 py-3 pl-10 pr-4 text-sm text-white placeholder:text-neutral-600 transition-colors focus:border-amber-400/60 focus:outline-none aria-[invalid=true]:border-red-400"
                  {...register("email", {
                    required: "Please enter your email address.",
                    pattern: {
                      value: /^[^@ ]+@[^@ ]+[.][^@ ]+$/,
                      message: "Enter a valid email address.",
                    },
                  })}
                />
                <Mail
                  size={16}
                  aria-hidden="true"
                  className="absolute left-3.5 top-3.5 text-neutral-500"
                />
              </div>
              {errors.email && (
                <p id="email-error" className="mt-1.5 text-sm text-red-400">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-xs uppercase tracking-widest text-neutral-400"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="At least 8 characters"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? "password-error" : undefined
                  }
                  className="w-full rounded-xl border border-white/10 bg-black/40 py-3 pl-10 pr-11 text-sm text-white placeholder:text-neutral-600 transition-colors focus:border-amber-400/60 focus:outline-none aria-[invalid=true]:border-red-400"
                  {...register("password", {
                    required: "Please enter a password.",
                    minLength: {
                      value: 8,
                      message: "Password must be at least 8 characters long.",
                    },
                  })}
                />
                <Lock
                  size={16}
                  aria-hidden="true"
                  className="absolute left-3.5 top-3.5 text-neutral-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="absolute right-3.5 top-3.5 text-neutral-500 transition-colors hover:text-neutral-300"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  aria-pressed={showPassword}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p id="password-error" className="mt-1.5 text-sm text-red-400">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-xs uppercase tracking-widest text-neutral-400"
              >
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  type={showPassword ? "text" : "password"}
                  autoComplete="new-password"
                  placeholder="Re-enter your password"
                  aria-invalid={Boolean(errors.confirmPassword)}
                  aria-describedby={
                    errors.confirmPassword
                      ? "confirm-password-error"
                      : undefined
                  }
                  className="w-full rounded-xl border border-white/10 bg-black/40 py-3 pl-10 pr-4 text-sm text-white placeholder:text-neutral-600 transition-colors focus:border-amber-400/60 focus:outline-none aria-[invalid=true]:border-red-400"
                  {...register("confirmPassword", {
                    required: "Please confirm your password.",
                    validate: (value) =>
                      value === getValues("password") ||
                      "Passwords do not match.",
                  })}
                />
                <Lock
                  size={16}
                  aria-hidden="true"
                  className="absolute left-3.5 top-3.5 text-neutral-500"
                />
              </div>
              {errors.confirmPassword && (
                <p
                  id="confirm-password-error"
                  className="mt-1.5 text-sm text-red-400"
                >
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber-400 px-4 py-3 text-sm font-semibold text-neutral-950 shadow-lg shadow-amber-400/10 transition-all hover:bg-amber-300 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <span>Create Account</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 border-t border-white/10 pt-6 text-center">
            <p className="text-xs text-neutral-400">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-amber-400 underline-offset-4 decoration-amber-400/40 transition-colors hover:underline"
              >
                Log in here
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

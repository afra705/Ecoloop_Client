"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AuthInput } from "./AuthInput";
import { AuthStatusAlert } from "./AuthStatusAlert";
import { GoogleAuthButton } from "./GoogleAuthButton";
import { LoaderIcon, LockIcon, MailIcon } from "./AuthIcons";

export type UserRole = "customer" | "operator" | "admin";

export const ROLE_DASHBOARD_MAP: Record<UserRole, string> = {
  customer: "/dashboard",
  operator: "/operator/dashboard",
  admin: "/admin/dashboard",
};

interface SignInFormValues {
  email: string;
  password: string;
}

interface SignInFormErrors {
  email?: string;
  password?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function SignInForm() {
  const [values, setValues] = useState<SignInFormValues>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<SignInFormErrors>({});
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "error" | "success" | "info";
    message: string;
  } | null>(null);

  const updateField = (field: keyof SignInFormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status) {
      setStatus(null);
    }
  };

  const validate = (): boolean => {
    const nextErrors: SignInFormErrors = {};
    const trimmedEmail = values.email.trim();

    if (!trimmedEmail) {
      nextErrors.email = "Email address is required.";
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!values.password) {
      nextErrors.password = "Password is required.";
    } else if (values.password.length < 8) {
      nextErrors.password = "Password must be at least 8 characters.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus(null);

    if (!validate()) {
      setStatus({
        type: "error",
        message: "Please fix the highlighted fields before continuing.",
      });
      return;
    }

    setIsLoading(true);
    try {
      // TODO: Replace with Better Auth signIn.email({ email: values.email.trim(), password: values.password })
      // After verified backend session retrieval, redirect based on verified server role via ROLE_DASHBOARD_MAP.
      await new Promise((resolve) => setTimeout(resolve, 400));
      setStatus({
        type: "info",
        message:
          "Sign-in form validated. Connect Better Auth backend endpoint to complete authentication and role-based redirect.",
      });
    } catch {
      setStatus({
        type: "error",
        message: "Unable to sign in right now. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleClick = () => {
    setStatus({
      type: "info",
      message:
        "Google Sign In UI is ready — wire Better Auth social sign-in when configured.",
    });
  };

  return (
    <div className="space-y-5">
      {status && <AuthStatusAlert type={status.type} message={status.message} />}

      <GoogleAuthButton
        label="Continue with Google"
        onClick={handleGoogleClick}
        disabled={isLoading}
      />

      <div className="relative flex items-center py-1">
        <div className="grow border-t border-[#064E3B]/10" />
        <span className="mx-3 shrink text-xs font-medium tracking-wider text-[#065F46]/60 uppercase">
          or sign in with email
        </span>
        <div className="grow border-t border-[#064E3B]/10" />
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <AuthInput
          id="signin-email"
          name="email"
          type="email"
          label="Email Address"
          placeholder="you@example.com"
          autoComplete="email"
          value={values.email}
          onChange={(val) => updateField("email", val)}
          error={errors.email}
          disabled={isLoading}
          icon={<MailIcon className="h-4 w-4" />}
        />

        <AuthInput
          id="signin-password"
          name="password"
          type="password"
          label="Password"
          placeholder="Enter your password"
          autoComplete="current-password"
          value={values.password}
          onChange={(val) => updateField("password", val)}
          error={errors.password}
          disabled={isLoading}
          icon={<LockIcon className="h-4 w-4" />}
        />

        <button
          type="submit"
          disabled={isLoading}
          className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-[#064E3B] px-5 py-3 text-sm font-semibold text-white shadow-sm shadow-[#064E3B]/20 transition-all duration-150 hover:bg-[#047857] focus:outline-none focus:ring-2 focus:ring-[#047857] focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-65"
        >
          {isLoading ? (
            <>
              <LoaderIcon className="h-4 w-4" />
              <span>Signing in...</span>
            </>
          ) : (
            <span>Sign In</span>
          )}
        </button>
      </form>

      <p className="text-center text-sm text-[#065F46]/80">
        Don&apos;t have an account?{" "}
        <Link
          href="/sign-up"
          className="font-semibold text-[#047857] underline-offset-4 transition-colors hover:text-[#064E3B] hover:underline"
        >
          Create one
        </Link>
      </p>
    </div>
  );
}

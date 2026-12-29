"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { LoginDto } from "@/lib/dto/login.dto";
import PasswordInput from "./PasswordInput";

const resolver = classValidatorResolver(LoginDto, { validator: { stopAtFirstError: true } });

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LoginDto>({
    resolver,
    mode: "onTouched",
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = () => {
    alert("Ready to send to backend");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <div>
        <label htmlFor="email" className="field-label">
          Email
        </label>
        <input
          id="email"
          type="email"
          autoComplete="email"
          className="field-input"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          {...register("email")}
        />
        {errors.email && (
          <p id="email-error" className="field-error">
            {errors.email.message}
          </p>
        )}
      </div>
      <div>
        <div className="flex items-baseline justify-between">
          <label htmlFor="password" className="field-label">
            Password
          </label>
          <Link href="/forget-password" className="text-link text-sm">
            Forgot password?
          </Link>
        </div>
        <PasswordInput
          id="password"
          autoComplete="current-password"
          aria-invalid={!!errors.password}
          aria-describedby={errors.password ? "password-error" : undefined}
          {...register("password")}
        />
        {errors.password && (
          <p id="password-error" className="field-error">
            {errors.password.message}
          </p>
        )}
      </div>
      <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
        Log in
      </button>
    </form>
  );
}

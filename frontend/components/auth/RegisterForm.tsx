"use client";

import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { useForm, useWatch } from "react-hook-form";
import { RegisterDto } from "@/lib/dto/register.dto";
import PasswordInput from "./PasswordInput";
import PasswordStrength from "./PasswordStrength";

const resolver = classValidatorResolver(RegisterDto, { validator: { stopAtFirstError: true } });

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "phoneNumber", label: "Phone number", type: "tel", autoComplete: "tel" },
  { name: "password", label: "Password", type: "password", autoComplete: "new-password" },
  { name: "confirmPassword", label: "Confirm password", type: "password", autoComplete: "new-password" },
] as const;

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterDto>({
    resolver,
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      phoneNumber: "",
      password: "",
      confirmPassword: "",
    },
  });
  const password = useWatch({ control, name: "password" });

  const onSubmit = () => {
    alert("Ready to send to backend");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      {fields.map((field) => {
        const inputProps = {
          id: field.name,
          autoComplete: field.autoComplete,
          "aria-invalid": !!errors[field.name],
          "aria-describedby": errors[field.name] ? `${field.name}-error` : undefined,
          // Editing the password must also re-check the confirmation.
          ...register(field.name, field.name === "password" ? { deps: ["confirmPassword"] } : {}),
        };

        return (
          <div key={field.name}>
            <label htmlFor={field.name} className="field-label">
              {field.label}
            </label>
            {field.type === "password" ? (
              <PasswordInput {...inputProps} />
            ) : (
              <input {...inputProps} type={field.type} className="field-input" />
            )}
            {errors[field.name] && (
              <p id={`${field.name}-error`} className="field-error">
                {errors[field.name]?.message}
              </p>
            )}
            {field.name === "password" && <PasswordStrength password={password} />}
          </div>
        );
      })}
      <button type="submit" disabled={isSubmitting} className="btn-primary w-full">
        Create account
      </button>
    </form>
  );
}

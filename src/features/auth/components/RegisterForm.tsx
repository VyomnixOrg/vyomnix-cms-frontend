"use client";

import { type FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/common/components/ui/button";
import { getErrorMessage } from "@/common/utils";
import {
  fieldErrorsFrom,
  registerSchema,
  type RegisterInput,
} from "@/features/auth/schema";
import { getCurrentUser, loginUser, registerUser } from "@/features/auth/services";
import { useAuthStore } from "@/features/auth/store";
import { FormField } from "./FormField";

const initialValues: RegisterInput = { name: "", email: "", password: "" };

type FieldErrors = Partial<Record<keyof RegisterInput, string>>;

export function RegisterForm() {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);

  const [values, setValues] = useState<RegisterInput>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(field: keyof RegisterInput, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (formError) {
      setFormError(null);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const result = registerSchema.safeParse(values);

    if (!result.success) {
      setErrors(fieldErrorsFrom<RegisterInput>(result.error));
      return;
    }

    setSubmitting(true);
    setErrors({});
    setFormError(null);

    try {
      await registerUser(result.data);

      const { accessToken } = await loginUser({
        email: result.data.email,
        password: result.data.password,
      });
      const user = await getCurrentUser();
      setSession(accessToken, user);

      router.replace("/dashboard");
    } catch (error) {
      setFormError(getErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {formError ? (
        <p
          role="alert"
          className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
        >
          {formError}
        </p>
      ) : null}

      <FormField
        id="name"
        label="Name"
        autoComplete="name"
        placeholder="Your name"
        value={values.name}
        onChange={(event) => handleChange("name", event.target.value)}
        error={errors.name}
      />

      <FormField
        id="email"
        label="Email"
        type="email"
        autoComplete="email"
        placeholder="you@example.com"
        value={values.email}
        onChange={(event) => handleChange("email", event.target.value)}
        error={errors.email}
      />

      <FormField
        id="password"
        label="Password"
        type="password"
        autoComplete="new-password"
        value={values.password}
        onChange={(event) => handleChange("password", event.target.value)}
        error={errors.password}
      />

      <Button
        type="submit"
        className="w-full"
        disabled={submitting}
      >
        {submitting ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}
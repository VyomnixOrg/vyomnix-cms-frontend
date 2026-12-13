"use client";

import { type FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/common/components/ui/button";
import { getErrorMessage } from "@/common/utils";
import { fieldErrorsFrom, loginSchema, type LoginInput } from "@/features/auth/schema";
import { getCurrentUser, loginUser } from "@/features/auth/services";
import { useAuthStore } from "@/features/auth/store";
import { FormField } from "./FormField";

const initialValues: LoginInput = { email: "", password: "" };

type FieldErrors = Partial<Record<keyof LoginInput, string>>;

export function LoginForm() {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);

  const [values, setValues] = useState<LoginInput>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  function handleChange(field: keyof LoginInput, value: string) {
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

    const result = loginSchema.safeParse(values);

    if (!result.success) {
      setErrors(fieldErrorsFrom<LoginInput>(result.error));
      return;
    }

    setSubmitting(true);
    setErrors({});
    setFormError(null);

    try {
      const { accessToken } = await loginUser(result.data);
      const user = await getCurrentUser();
      setSession(accessToken, user);
      router.replace(user.role === "superadmin" ? "/admins" : "/dashboard");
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
        autoComplete="current-password"
        value={values.password}
        onChange={(event) => handleChange("password", event.target.value)}
        error={errors.password}
      />

      <div className="text-right"><Link href="/forgot-password" className="text-sm font-medium text-[#24553b] hover:underline">Forgot password?</Link></div>

      <Button
        type="submit"
        className="w-full"
        disabled={submitting}
      >
        {submitting ? "Signing in..." : "Sign in"}
      </Button>
    </form>
  );
}

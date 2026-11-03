import { z } from "zod";

export const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export function fieldErrorsFrom<I extends object>(
  error: z.ZodError<I>
): Partial<Record<keyof I, string>> {
  const errors: Partial<Record<keyof I, string>> = {};

  for (const issue of error.issues) {
    const field = issue.path[0] as keyof I;
    if (issue.message) {
      errors[field] = issue.message;
    }
  }

  return errors;
}

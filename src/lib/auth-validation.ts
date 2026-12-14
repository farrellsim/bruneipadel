export type AuthMode = "login" | "register";
export type AuthErrors = Partial<Record<"email" | "password" | "confirm", string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Client-side checks for the login and sign-up forms. The server re-checks in phase 2. */
export function validate(
  mode: AuthMode,
  values: { email: string; password: string; confirm: string },
): AuthErrors {
  const errors: AuthErrors = {};
  if (!EMAIL.test(values.email.trim())) errors.email = "Enter a valid email address.";
  if (mode === "register") {
    if (values.password.length < 8) errors.password = "Use at least 8 characters.";
    if (values.confirm !== values.password) errors.confirm = "Passwords don't match.";
  } else if (!values.password) {
    errors.password = "Enter your password.";
  }
  return errors;
}

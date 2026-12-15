import { describe, expect, it } from "vitest";
import { validate } from "./auth-validation";

describe("validate", () => {
  it("accepts a valid login", () => {
    expect(validate("login", { email: "a@b.co", password: "x", confirm: "" })).toEqual({});
  });

  it("asks for a real email and a password on login", () => {
    expect(validate("login", { email: "nope", password: "", confirm: "" })).toEqual({
      email: "Enter a valid email address.",
      password: "Enter your password.",
    });
  });

  it("ignores spaces around the email", () => {
    expect(validate("login", { email: "  a@b.co ", password: "x", confirm: "" })).toEqual({});
  });

  it("needs 8+ characters and a matching confirmation to register", () => {
    expect(validate("register", { email: "a@b.co", password: "short", confirm: "shorter" })).toEqual({
      password: "Use at least 8 characters.",
      confirm: "Passwords don't match.",
    });
    expect(validate("register", { email: "a@b.co", password: "longenough", confirm: "longenough" })).toEqual({});
  });
});

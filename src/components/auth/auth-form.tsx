"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Eye, EyeOff, Info, Lock, LogIn, Mail, UserPlus } from "lucide-react";
import { CONTACT } from "@/lib/site";
import { cn } from "@/lib/cn";
import { validate, type AuthErrors as Errors, type AuthMode as Mode } from "@/lib/auth-validation";

/**
 * Login and sign-up form. Phase 1 has no accounts yet, so a valid submit shows
 * a notice instead of signing in; Supabase Auth replaces `onSubmit` in phase 2.
 */
export function AuthForm({ mode }: { mode: Mode }) {
  const [values, setValues] = useState({ email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [show, setShow] = useState(false);
  const [notice, setNotice] = useState(false);
  const isRegister = mode === "register";

  function set(field: keyof typeof values) {
    return (e: React.ChangeEvent<HTMLInputElement>) => {
      setValues((v) => ({ ...v, [field]: e.target.value }));
      if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
    };
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const found = validate(mode, values);
    setErrors(found);
    setNotice(Object.keys(found).length === 0);
  }

  return (
    <div>
      <p className="eyebrow flex items-center gap-2">
        {isRegister ? <UserPlus className="size-3.5" /> : <LogIn className="size-3.5" />} Brunei Padel League
      </p>
      <h1 className="display mt-4 text-[clamp(2rem,6vw,2.75rem)]">{isRegister ? "Start your BPL journey" : "Welcome back"}</h1>
      <p className="mt-3 font-mono text-sm text-muted-foreground">
        {isRegister
          ? "Create your account and become part of Brunei's padel community."
          : "Your next match starts here."}
      </p>

      <div className="mt-8 rounded-2xl border border-border bg-card p-6 sm:p-7">
        <button
          type="button"
          onClick={() => setNotice(true)}
          className="flex h-12 w-full items-center justify-center gap-3 rounded-xl border border-border bg-background/50 text-sm font-semibold transition-colors hover:border-muted-foreground/50"
        >
          <GoogleMark />
          Continue with Google
        </button>

        <div className="my-6 flex items-center gap-4 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">
          <span className="h-px flex-1 bg-border" /> or <span className="h-px flex-1 bg-border" />
        </div>

        <form noValidate onSubmit={onSubmit} className="space-y-5">
          <Field
            label="Email"
            required={isRegister}
            icon={<Mail className="size-4" />}
            error={errors.email}
            input={{ type: "email", autoComplete: "email", placeholder: "you@example.com", value: values.email, onChange: set("email") }}
          />
          <Field
            label="Password"
            required={isRegister}
            icon={<Lock className="size-4" />}
            error={errors.password}
            hint={isRegister ? "Use a secure password you don't use elsewhere." : undefined}
            aside={
              !isRegister && (
                <button type="button" onClick={() => setNotice(true)} className="font-mono text-xs text-accent hover:underline">
                  Forgot password?
                </button>
              )
            }
            input={{
              type: show ? "text" : "password",
              autoComplete: isRegister ? "new-password" : "current-password",
              placeholder: "••••••••",
              value: values.password,
              onChange: set("password"),
            }}
            toggle={{ shown: show, onToggle: () => setShow((s) => !s) }}
          />
          {isRegister && (
            <Field
              label="Confirm password"
              required
              icon={<Lock className="size-4" />}
              error={errors.confirm}
              input={{ type: show ? "text" : "password", autoComplete: "new-password", placeholder: "••••••••", value: values.confirm, onChange: set("confirm") }}
            />
          )}
          {isRegister && <p className="font-mono text-xs text-muted-foreground">* Required fields</p>}

          <button
            type="submit"
            className="h-12 w-full rounded-xl bg-foreground text-sm font-semibold text-background transition-transform hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.99]"
          >
            {isRegister ? "Create my account" : "Log in"}
          </button>

          <AnimatePresence>
            {notice && (
              <motion.p
                role="status"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <span className="flex gap-3 rounded-xl border border-accent/30 bg-accent-soft p-4 text-sm">
                  <Info className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
                  <span>
                    Player accounts are moving to the new site and open soon. Follow{" "}
                    <a href={CONTACT.instagram} target="_blank" rel="noreferrer" className="font-semibold underline underline-offset-2">
                      {CONTACT.instagramHandle}
                    </a>{" "}
                    for the launch.
                  </span>
                </span>
              </motion.p>
            )}
          </AnimatePresence>
        </form>
      </div>

      <p className="mt-6 text-center font-mono text-sm text-muted-foreground">
        {isRegister ? (
          <>
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-foreground underline-offset-4 hover:underline">
              Log in
            </Link>
          </>
        ) : (
          <>
            New to the league?{" "}
            <Link href="/register" className="font-semibold text-foreground underline-offset-4 hover:underline">
              Create your BPL account
            </Link>
          </>
        )}
      </p>
    </div>
  );
}

function Field({
  label,
  required,
  icon,
  error,
  hint,
  aside,
  input,
  toggle,
}: {
  label: string;
  required?: boolean;
  icon: React.ReactNode;
  error?: string;
  hint?: string;
  aside?: React.ReactNode;
  input: React.InputHTMLAttributes<HTMLInputElement>;
  toggle?: { shown: boolean; onToggle: () => void };
}) {
  const id = useId();
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label htmlFor={id} className="text-sm font-medium">
          {label}
          {required && <span className="text-accent"> *</span>}
        </label>
        {aside}
      </div>
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground">{icon}</span>
        <input
          id={id}
          aria-invalid={Boolean(error)}
          aria-describedby={describedBy}
          className={cn(
            "h-12 w-full rounded-xl border bg-background/50 pl-11 pr-11 font-mono text-sm outline-none transition-[border-color,box-shadow] placeholder:text-muted-foreground/60 hover:border-muted-foreground/40 focus:ring-4",
            error ? "border-rose-400/70 focus:border-rose-400 focus:ring-rose-400/15" : "border-border focus:border-accent focus:ring-accent/15",
          )}
          {...input}
        />
        {toggle && (
          <button
            type="button"
            onClick={toggle.onToggle}
            aria-label={toggle.shown ? "Hide password" : "Show password"}
            className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-lg text-muted-foreground hover:text-foreground"
          >
            {toggle.shown ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        )}
      </div>
      {error ? (
        <p id={`${id}-error`} className="mt-1.5 font-mono text-xs text-rose-400">
          {error}
        </p>
      ) : (
        hint && (
          <p id={`${id}-hint`} className="mt-1.5 font-mono text-xs text-muted-foreground">
            {hint}
          </p>
        )
      )}
    </div>
  );
}

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

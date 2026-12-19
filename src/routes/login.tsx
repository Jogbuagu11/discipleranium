import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";

import { Panel } from "@/components/game/ui";
import { useAuth } from "@/lib/auth";
import logo from "@/assets/discipleranium-logo.png.asset.json";

export const Route = createFileRoute("/login")({
  head: () => ({
    meta: [
      { title: "Sign In — Discipleranium" },
      { name: "description", content: "Sign in to sync your progress across devices." },
      { property: "og:title", content: "Sign In — Discipleranium" },
      { property: "og:description", content: "Sign in to sync your progress across devices." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LoginPage,
});

function LoginPage() {
  const { signInWithApple, signInWithGoogle, signInWithEmail, signUpWithEmail, signInWithMagicLink } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "signup" | "magic">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    let result: { error: string | null };
    if (mode === "magic") {
      result = await signInWithMagicLink(email);
      if (!result.error) {
        toast.success("Check your email for a sign-in link!");
        setBusy(false);
        return;
      }
    } else if (mode === "signup") {
      result = await signUpWithEmail(email, password, name);
      if (!result.error) {
        toast.success("Check your email to confirm your account!");
        setBusy(false);
        return;
      }
    } else {
      result = await signInWithEmail(email, password);
      if (!result.error) {
        navigate({ to: "/" });
        setBusy(false);
        return;
      }
    }
    if (result.error) toast.error(result.error);
    setBusy(false);
  };

  return (
    <div className="mx-auto max-w-md space-y-5 py-8">
      <div className="text-center">
        <img src={logo.url} alt="Discipleranium" width={1920} height={673} className="mx-auto w-56" />
        <h1 className="mt-4 text-4xl text-amber">
          {mode === "signup" ? "Create Account" : "Welcome Back"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {mode === "signup"
            ? "Sign up to sync your progress across devices."
            : "Sign in to continue your adventure."}
        </p>
      </div>

      <Panel className="space-y-4">
        <button
          type="button"
          onClick={signInWithApple}
          className="pop pop-press flex w-full items-center justify-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-bold text-black"
        >
          <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
          </svg>
          Continue with Apple
        </button>

        <button
          type="button"
          onClick={signInWithGoogle}
          className="pop pop-press flex w-full items-center justify-center gap-3 rounded-xl bg-white px-4 py-3 text-sm font-bold text-black"
        >
          <svg className="size-5" viewBox="0 0 24 24">
            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
          </svg>
          Continue with Google
        </button>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-border" />
          <span className="text-xs font-bold uppercase text-muted-foreground">or</span>
          <div className="h-px flex-1 bg-border" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          {mode === "signup" && (
            <input
              type="text"
              placeholder="Explorer name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={20}
              className="pop w-full rounded-lg bg-paper px-3 py-2.5 text-sm font-bold text-paper-foreground"
            />
          )}
          <input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="pop w-full rounded-lg bg-paper px-3 py-2.5 text-sm font-bold text-paper-foreground"
          />
          {mode !== "magic" && (
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              className="pop w-full rounded-lg bg-paper px-3 py-2.5 text-sm font-bold text-paper-foreground"
            />
          )}
          <button
            type="submit"
            disabled={busy}
            className="pop pop-press w-full rounded-xl bg-lime px-4 py-3 text-sm font-extrabold text-ink disabled:opacity-50"
          >
            {busy
              ? "Working..."
              : mode === "magic"
                ? "Send sign-in link"
                : mode === "signup"
                  ? "Create account"
                  : "Sign in"}
          </button>
        </form>

        <div className="flex flex-wrap justify-center gap-3 text-xs font-bold">
          {mode === "login" ? (
            <>
              <button type="button" onClick={() => setMode("signup")} className="text-cyan hover:underline">
                Create account
              </button>
              <button type="button" onClick={() => setMode("magic")} className="text-amber hover:underline">
                Use magic link
              </button>
            </>
          ) : (
            <button type="button" onClick={() => setMode("login")} className="text-cyan hover:underline">
              Back to sign in
            </button>
          )}
        </div>
      </Panel>

      <p className="text-center text-xs text-muted-foreground">
        By signing in, you agree to our{" "}
        <Link to="/terms" className="text-cyan underline">Terms</Link> and{" "}
        <Link to="/privacy" className="text-cyan underline">Privacy Policy</Link>.
      </p>
      <p className="text-center">
        <Link to="/" className="text-sm font-bold text-muted-foreground hover:text-foreground">
          Continue without an account
        </Link>
      </p>
    </div>
  );
}
